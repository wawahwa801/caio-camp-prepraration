import pandas as pd
import numpy as np
import pickle
import matplotlib.pyplot as plt
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.model_selection import TimeSeriesSplit, GridSearchCV, RandomizedSearchCV, cross_val_score

train = pd.read_csv('train.csv')
test = pd.read_csv('test.csv')
out = pd.read_csv('sample_submission.csv')
assert test.ID.equals(out.ID) and out.ID.is_unique
cols = ['km', 'district']
X, y = train[cols], train.minutes

def submit(pred):
    out['minutes'] = pred
    assert out.minutes.between(5, 90).all()
    out.to_csv('submission.csv', index=False)

submit(y.median())
out.to_csv('baseline.csv', index=False)
# The last 12 training days are for a single audit after selection.
dev, audit = slice(0,48), slice(48,None)
splits = list(TimeSeriesSplit(3).split(X.iloc[dev]))
prep = ColumnTransformer([
    ('distance', make_pipeline(SimpleImputer(strategy='median'), StandardScaler()), ['km']),
    ('area', OneHotEncoder(handle_unknown='ignore'), ['district'])])
linear = make_pipeline(prep, LinearRegression())
tree = make_pipeline(prep, DecisionTreeRegressor(random_state=7))
score = 'neg_mean_absolute_error'
loss = -cross_val_score(linear, X.iloc[dev], y.iloc[dev], cv=splits, scoring=score).mean()
print('linear MAE', loss)
best = linear
for search in [
    GridSearchCV(tree, {'decisiontreeregressor__max_depth':[2,3,4,5]}, cv=splits, scoring=score, refit=False),
    RandomizedSearchCV(tree, {'decisiontreeregressor__max_depth':list(range(2,12))},
                       n_iter=4, random_state=7, cv=splits, scoring=score, refit=False)]:
    search.fit(X.iloc[dev], y.iloc[dev])
    print(search.best_params_, 'MAE', -search.best_score_)
    if -search.best_score_ < loss:
        from sklearn.base import clone
        best = clone(tree).set_params(**search.best_params_)
        loss = -search.best_score_

best.fit(X.iloc[dev], y.iloc[dev])
p = best.predict(X.iloc[audit])
r = y.iloc[audit] - p
print('audit MAE', abs(r).mean(), 'largest residual', r.loc[abs(r).idxmax()])
print(train.loc[abs(r).idxmax(), ['ID','km','district']])
fig, axes = plt.subplots(1, 3, figsize=(9,3))
for ax, v, title in zip(axes, [p, train.day.iloc[audit], X.district.iloc[audit]], ['Prediction (min)','Day','District']):
    ax.scatter(v,r)
    ax.axhline(0, color='grey')
    ax.set_xlabel(title)
axes[0].set_ylabel('Actual minus prediction (min)')
fig.tight_layout()
best.fit(X,y)
with open('pipeline.pkl','wb') as f:
    pickle.dump(best,f)
with open('pipeline.pkl','rb') as f:
    restored = pickle.load(f)
pred = restored.predict(test[cols])
np.testing.assert_allclose(pred,best.predict(test[cols]))
submit(pred)
print(out)
