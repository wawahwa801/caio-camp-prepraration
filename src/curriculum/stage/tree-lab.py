import numpy as np
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, export_text
from sklearn.model_selection import KFold, cross_val_score
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsRegressor

X = np.array([1,1,2,3,4,5,6,6])[:,None]
y = np.array([1,1,0,1,0,1,0,0])
def gini(labels):
    p = labels.mean()
    return 2*p*(1-p)
values = np.unique(X)
for a,b in zip(values,values[1:]):
    t = (a+b)/2
    left = X[:,0] <= t
    gain = gini(y)-sum(len(part)*gini(part) for part in [y[left],y[~left]])/len(y)
    print(t, round(gain,4))
tree = DecisionTreeClassifier(max_depth=2, min_samples_leaf=2, random_state=0).fit(X,y)
print(export_text(tree))
minutes = [8,9,11,15,18,17,23,24]
folds = list(KFold(4).split(X))
for model in [LinearRegression(), DecisionTreeRegressor(max_depth=2, random_state=0), KNeighborsRegressor(2)]:
    pipe = make_pipeline(StandardScaler(),model)
    print(type(model).__name__, -cross_val_score(pipe,X,minutes,cv=folds,scoring='neg_mean_absolute_error').mean())
