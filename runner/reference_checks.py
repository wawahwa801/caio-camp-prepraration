"""Independent, small numerical baselines for the extended lab output fixtures.
Run with the project Python. No learner code, network, profile or saved work.
"""
import os
import sys
import subprocess
from contextlib import chdir
from heapq import heappop, heappush
from itertools import product
from pathlib import Path
from tempfile import TemporaryDirectory
from time import perf_counter

for name in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'MKL_NUM_THREADS'):
    os.environ[name] = '1'
import joblib
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.datasets import make_blobs, make_classification
from sklearn.ensemble import RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, f1_score, make_scorer, recall_score
from sklearn.model_selection import StratifiedKFold, GroupKFold, cross_validate, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder, PolynomialFeatures

import labs
from extended import check_task, submission


def verify(task, **data):
    print(task, check_task(task, data, {}))


def export(task, ids, predictions):
    test = pd.read_csv('test.csv', dtype={'ID': str})
    frame = pd.DataFrame({'ID': test.ID, 'target': predictions})
    frame.to_csv('submission.csv', index=False)
    assert submission(task, Path('submission.csv').read_text(), ids) == list(map(str, predictions))
    print(task, len(ids), 'ordered rows')


def recover(task, ids, model, frame):
    """Reload only our own disposable fixture in an isolated interpreter."""
    expected = list(map(str, model.predict(frame)))
    export(task, ids, expected)
    joblib.dump((model, frame), 'recovery.joblib')
    # Lose the exported file, then reconstruct it without the fitting process.
    Path('submission.csv').unlink()
    start = perf_counter()
    subprocess.run([sys.executable, '-IB', '-c', """
import joblib, pandas as pd
model, features = joblib.load('recovery.joblib')
rows = pd.read_csv('test.csv', dtype={'ID':str})
pd.DataFrame({'ID':rows.ID,'target':model.predict(features)}).to_csv('submission.csv',index=False)
"""], check=True, timeout=120)
    restored = Path('submission.csv').read_text()
    assert submission(task, restored, ids) == expected
    lines = restored.splitlines()
    first = lines[1].split(',')[0]
    for invalid in [lines[:0:-1], [first + ',', *lines[2:]], [first + ',unknown', *lines[2:]]]:
        try:
            submission(task, '\n'.join([lines[0], *invalid]), ids)
        except AssertionError:
            continue
        raise AssertionError('Invalid export passed')
    print(task, 'fresh process regenerated', len(ids), 'rows and rejected reversal', round(perf_counter()-start,2), 's')


def delivery_features():
    # Independent reconstruction from the raw measurements, after dropping
    # the duplicate. The validation median must not affect the training fill.
    km = pd.Series([1500/1000, 3, None, 0, None, 90, None, 500/1000, None])
    clean = pd.DataFrame(dict(parcel=list("ABCDEFGHI"),
                              km=km.fillna(km[:5].median()), missing=km.isna().astype(int)))
    verify('D13.7', clean=clean)

    # Reconstruct the grid from its generating rule, then solve by least
    # squares rather than using the reference solution's sklearn estimator.
    i = np.arange(12)
    depot, rain, rush = i % 3, i // 2 % 2, i % 2
    y = 12 + 2*rain + 4*rush + 8*rain*rush + depot - 1
    design = np.column_stack((np.ones(len(i)), rain, rush, rain*rush))
    pred = np.empty((12, 2))
    scores = []
    for d in range(3):
        valid = depot == d
        for j in range(2):
            x = design[:, :3+j]
            coef = np.linalg.lstsq(x[~valid], y[~valid], rcond=None)[0]
            pred[valid, j] = x[valid] @ coef
        scores.append(np.abs(pred[valid] - y[valid, None]).mean(axis=0))
    verify('D13.9', predictions=pd.DataFrame(pred, columns=['raw', 'product']), scores=scores)


def income():
    ids = labs.prepare('D12.1')
    data = pd.read_csv('train.csv', dtype={'sector': object})
    X, y = data[['age','sector']], data.target
    xt, xv, yt, yv = train_test_split(X, y, stratify=y, random_state=42, test_size=.2)
    verify('D12.1', y_train=yt, y_valid=yv, baseline_pred=[yt.mode()[0]]*len(yv))
    pre = ColumnTransformer([
        ('age', make_pipeline(SimpleImputer(strategy='median'), StandardScaler()), ['age']),
        ('sector', make_pipeline(SimpleImputer(strategy='most_frequent'),
                                 OneHotEncoder(handle_unknown='ignore', sparse_output=False)), ['sector'])])
    algorithms = [LogisticRegression(), RandomForestClassifier(random_state=42, n_jobs=1),
                  HistGradientBoostingClassifier(random_state=42)]
    models = {type(clf).__name__: make_pipeline(pre, clf) for clf in algorithms}
    verify('D12.2', pipeline=next(iter(models.values())).fit(xt, yt), X_valid=xv)
    folds = list(StratifiedKFold(5, shuffle=True, random_state=42).split(xt, yt))
    metrics = dict(f1='f1_macro', balanced='balanced_accuracy',
                   recall=make_scorer(recall_score, pos_label=yt.value_counts().idxmin()))

    def evaluate(model):
        return cross_validate(model, xt, yt, cv=folds, scoring=metrics, n_jobs=1, error_score='raise')

    results = {k: evaluate(m) for k,m in models.items()}
    verify('D12.3', comparison={k:list(zip(v['test_f1'], v['test_balanced'])) for k,v in results.items()})
    winner = max(results, key=lambda k:results[k]['test_f1'].mean())
    experiments = []
    from sklearn.base import clone
    for setting in ('drop','infrequent'):
        candidate = clone(models[winner])
        if setting == 'drop':
            candidate.set_params(columntransformer__sector='drop')
        else:
            candidate.set_params(columntransformer__sector__onehotencoder__min_frequency=.34)
        scores = evaluate(candidate)
        experiments.append((setting, scores['test_f1'].mean(), scores['fit_time'].sum(), scores['test_recall'].mean()))
    verify('D12.4', experiments=experiments)
    test = pd.read_csv('test.csv', dtype={'sector': object})
    recover('D12.5', ids, models[winner].fit(X,y), test[X.columns])


def grid():
    cells = set(product(range(3), repeat=2))-{(1,1)}
    goal = (2,2)
    moves = [(0,1),(1,0),(0,-1),(-1,0)]
    def transition(s, a):
        t = tuple(i+j for i,j in zip(s,moves[a]))
        return t if t in cells else s
    values = dict.fromkeys(cells, 0.)
    for _ in range(100):
        old = values.copy()
        for s in cells-{goal}:
            values[s] = max(1 if t == goal else -.04+.9*old[t] for t in (transition(s,a) for a in range(4)))
        if max(abs(values[s]-old[s]) for s in cells)<1e-6:
            break
    verify('D15.3', values=values)
    rng = np.random.default_rng(42)
    q = {s:np.zeros(4) for s in cells}
    returns = []
    for _ in range(10000):
        s = (0,0)
        total = 0.
        for step in range(100):
            a = rng.integers(4) if rng.random()<.2 else q[s].argmax()
            t = transition(s,a)
            reward = 1 if t==goal else -.04
            total += reward*.9**step
            q[s][a] += .2*(reward+.9*q[t].max()-q[s][a])
            s = t
            if s==goal:
                break
        returns.append(total)
    path = [(0,0)]
    while path[-1]!=goal and len(path)<10:
        path.append(transition(path[-1],q[path[-1]].argmax()))
    assert len(path)==5
    verify('D15.4', path=path, returns=returns)


def network():
    X,y = make_blobs(n_samples=300,centers=3,n_features=2,random_state=42)
    xt,xv,yt,yv = train_test_split(X,y,test_size=.2,stratify=y,random_state=42)
    curves = {}
    for width in (4,16,64):
        rng = np.random.default_rng(42)
        params = [rng.normal(0,.15,(2,width)), np.zeros(width), rng.normal(0,.15,(width,3)), np.zeros(3)]
        w,b,v,c = params

        def loss(x,y):
            h = np.maximum(x@w+b,0)
            z = h@v+c
            z -= z.max(axis=1,keepdims=True)
            logp = z-np.log(np.exp(z).sum(axis=1,keepdims=True))
            delta = (np.exp(logp)-np.eye(3)[y])/len(y)
            dh = (delta@v.T)*(h>0)
            return -logp[np.arange(len(y)),y].mean(), [x.T@dh,dh.sum(0),h.T@delta,delta.sum(0)]

        train,valid = [],[]
        for _ in range(10):
            for rows in np.array_split(rng.permutation(len(yt)),10):
                for param,grad in zip(params,loss(xt[rows],yt[rows])[1]):
                    param -= .03*grad
            train.append(loss(xt,yt)[0])
            valid.append(loss(xv,yv)[0])
        curves[width] = train,valid
        if width==16:
            verify('D16.3', W1=w,W2=v,b1=b,b2=c,losses=train)
            analytic = loss(xt,yt)[1]
            gradients = {}
            for name,k,index in [('W1[0,0]',0,(0,0)),('W2[0,1]',2,(0,1)),('b1[0]',1,0)]:
                p = params[k]
                original = p[index]
                p[index] = original+1e-5
                plus = loss(xt,yt)[0]
                p[index] = original-1e-5
                minus = loss(xt,yt)[0]
                p[index] = original
                gradients[name] = analytic[k][index], (plus-minus)/2e-5
            print(gradients)
            verify('D16.4', gradients=gradients)
            assert any(abs(a+b)>1e-4 for a,b in gradients.values())
            verify('D25.3', checks={k:bool(np.isclose(a,b)) for k,(a,b) in gradients.items()})
    verify('D16.5', curves=curves)


def messages():
    ids = labs.prepare('D19.1')
    data = pd.read_csv('train.csv')
    train,valid = data[data.template<4], data[data.template>=4]
    xt,yt,xv,yv = train.text,train.target,valid.text,valid.target
    labels = dict(y_train=yt,y_valid=yv)
    verify('D19.1', baseline_pred=[yt.mode()[0]]*len(yv), **labels)
    scores = []
    for analyzer,span in [('word',(1,1)),('word',(1,2)),('char',(2,4))]:
        model = make_pipeline(TfidfVectorizer(analyzer=analyzer,ngram_range=span),LogisticRegression()).fit(xt,yt)
        pred = model.predict(xv)
        if not scores:
            verify('D19.2', valid_pred=pred, confusion=confusion_matrix(yv,pred), **labels)
        score = f1_score(yv,pred,average='macro')
        if not scores or score>max(scores):
            joblib.dump(model,'model.joblib')
        scores.append(score)
    verify('D19.3', scores=scores)
    chosen = joblib.load('model.joblib')
    words = [line.split() for line in xv]
    positions = [(i,j) for i,row in enumerate(words) for j in range(len(row))]
    for k in np.random.default_rng(42).choice(len(positions),round(.05*len(positions)),replace=False):
        i,j = positions[k]
        words[i][j]=''
    stressed = [' '.join(row) for row in words]
    verify('D19.4', X_valid=xv,valid=valid,stressed=stressed,stress_pred=chosen.predict(stressed), **labels)
    recover('D19.4',ids,chosen,pd.read_csv('test.csv').text)


def sensors():
    ids = labs.prepare('D23.2')
    data = pd.read_csv('train.csv')
    train,valid = data[data.site<6], data[data.site>=6]
    cols = ['temperature','load']
    xt,yt,xv,yv = train[cols],train.target,valid[cols],valid.target
    model = make_pipeline(StandardScaler(),LogisticRegression()).fit(xt,yt)
    recover('D23.2',ids,model,pd.read_csv('test.csv')[cols])
    folds = list(GroupKFold(3).split(xt,yt,groups=train.site))
    records = []
    for name,degree,c in [('base',1,1),('quadratic',2,1),('penalty',1,.1)]:
        pipe = make_pipeline(PolynomialFeatures(degree,include_bias=False),StandardScaler(),LogisticRegression(C=c))
        start = perf_counter()
        scores = cross_validate(pipe,xt,yt,cv=folds,scoring='f1_macro',error_score='raise')['test_score']
        records.append((name,scores.mean(),scores.std(),perf_counter()-start))
    verify('D23.3', experiments=records)
    pred = model.predict(xv)
    worst = valid.iloc[np.argsort(abs(model.predict_proba(xv)[:,1]-yv.to_numpy()))[-5:]]
    verify('D23.4',valid=valid,y_train=yt,y_valid=yv,valid_pred=pred,worst_ids=worst.ID,confusion=confusion_matrix(yv,pred))


def inference():
    X,y = make_classification(n_samples=400,n_features=330,n_informative=30,n_redundant=0,random_state=42)
    xt,_,yt,_ = train_test_split(X,y,train_size=200,stratify=y,random_state=42)
    scores = {}
    for c in [.01,.1,1,10,100]:
        cv = cross_validate(make_pipeline(StandardScaler(),LogisticRegression(C=c,max_iter=1000)),
                            xt,yt,cv=5,return_train_score=True,error_score='raise')
        scores[c]=cv['train_score'].mean(),cv['test_score'].mean()
    verify('D20.3',scores=scores)
    joint=np.zeros(2)
    for a,b,c,d in product(range(2),repeat=4):
        pc,pd=.1+.3*a+.4*b,.2+.6*c
        joint[a]+=.25*(pc if c else 1-pc)*(pd if d else 1-pd)*d
    likelihood=[.2+.6*(.1+.3*a+.4*.5) for a in [0,1]]
    verify('D21.4',posterior=likelihood[1]/sum(likelihood),enumerated=joint[1]/joint.sum())


def searches():
    records={}
    for seed in range(5):
        walls=np.random.default_rng(seed).random((30,30))<.2
        walls[0,0]=walls[29,29]=False
        records[seed]=[]
        for weight in (0,1,1.5):
            heap=[(0,0,0,0)]
            best={(0,0):0}
            count=0
            cost=np.inf
            while heap:
                _,g,r,c=heappop(heap)
                if g!=best[r,c]:
                    continue
                count+=1
                if r==c==29:
                    cost=g
                    break
                for i,j in [(r-1,c),(r+1,c),(r,c-1),(r,c+1)]:
                    if 0<=i<30 and 0<=j<30 and not walls[i,j] and g+1<best.get((i,j),np.inf):
                        best[i,j]=g+1
                        heappush(heap,(g+1+weight*(58-i-j),g+1,i,j))
            records[seed].append((cost,count))
    verify('D22.3', searches=records)
    calls=[]
    for mrv in (True,False):
        board=[[1,2,3,4],[3,0,0,0],[0,4,0,0],[0,0,0,0]]
        calls.append(0)
        def fill():
            calls[-1]+=1
            pending=[]
            for i,j in product(range(4),repeat=2):
                if not board[i][j]:
                    domain=sorted({1,2,3,4}-set(board[i])-{row[j] for row in board})
                    if not domain:
                        return False
                    pending.append((len(domain) if mrv else 0,i,j,domain))
            if not pending:
                return True
            _,i,j,domain=min(pending)
            for value in domain:
                board[i][j]=value
                if fill():
                    return True
                board[i][j]=0
            return False
        assert fill()
    verify('D22.4', solution=board,calls=calls)
    print(board,calls)


def vision():
    import torch
    from torch import nn
    from torch.utils.data import DataLoader, random_split
    from torchvision.transforms import RandomHorizontalFlip, RandomRotation, Compose
    torch.set_num_threads(2)
    pool = labs.fashion(Path.home()/'Library/Application Support/CAIO/fashion-v1','quick')
    train, valid = random_split(pool,[1600,400],generator=torch.Generator().manual_seed(42))
    transform = Compose([RandomHorizontalFlip(),RandomRotation(8)])
    ablation = {}
    for name in ('baseline','augmented'):
        torch.manual_seed(42)
        loader = DataLoader(train,batch_size=64,shuffle=True,generator=torch.Generator().manual_seed(42))
        model = nn.Sequential(nn.Conv2d(1,16,3,padding=1),nn.ReLU(),nn.MaxPool2d(2),
                              nn.Conv2d(16,32,3,padding=1),nn.ReLU(),nn.MaxPool2d(2),
                              nn.Flatten(),nn.Linear(1568,10))
        assert sum(p.numel() for p in model.parameters()) == 20490
        opt = torch.optim.Adam(model.parameters())
        for x,y in loader:
            if name=='augmented':
                x = torch.stack([transform(row) for row in x])
            opt.zero_grad()
            loss = nn.functional.cross_entropy(model(x),y)
            loss.backward()
            opt.step()
        model.eval()
        with torch.no_grad():
            hits=sum((model(x).argmax(1)==y).sum().item() for x,y in DataLoader(valid,batch_size=64))
        ablation[name]=hits/len(valid)
        torch.save(model.state_dict(),'model.pt')
        verify('D17.3',model=model)
    verify('D17.4',ablation=ablation)
    print(ablation)
    verify('D17.5',model=model)
    for bug in [nn.Sequential(model, nn.Softmax(dim=1)).eval(),
                nn.Sequential(model, nn.Dropout()).train()]:
        try:
            check_task('D17.5',dict(model=bug),{})
        except AssertionError:
            continue
        raise AssertionError('Defective model passed validation')
    assert model[:-1](torch.zeros(2,1,28,28)).shape == (2,1568)


if __name__ == '__main__':
    with TemporaryDirectory() as folder, chdir(folder):
        for task in (income, delivery_features, grid, network, messages, sensors, inference, searches, vision):
            task()
