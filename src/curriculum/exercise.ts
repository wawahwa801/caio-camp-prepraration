import {fashion} from './starters'
import {calculationSchema} from './calculations'
import {lesson, type readings} from './lesson'
import {plans} from './plans'
import type {Problem} from '../contracts'

export interface Exercise {
  id:string
  title:string
  label:Problem['sourceLabel']
  time:string
  prompt:string
  solution:string
  explanation:string
  example:string
  hints:[string,string]
  mistake:string
  exit:string
  criteria:[string,string]
}

const frame = `import pandas as pd
dev = pd.read_csv("train.csv")
test = pd.read_csv("test.csv")
sample = pd.read_csv("sample_submission.csv")
# Keep test sealed until export. Use ID only to preserve row order.
`
const starters:Record<string,string>={
  'D12.1':frame+`for df in (dev, test):
    df['sector'] = df.sector.astype('str').astype(object)
from sklearn.model_selection import train_test_split
X_train, X_valid, y_train, y_valid = train_test_split(
    dev[["age", "sector"]].astype({"sector": "object"}), dev.target,
    test_size=.2, stratify=dev.target, random_state=42)
`,
  'D19.1':frame+`# Split by template. Only text is a model input.
train = dev[dev.template < 4]
valid = dev[dev.template >= 4]
X_train, y_train = train.text, train.target
X_valid, y_valid = valid.text.copy(), valid.target
`,
  'D23.2':frame+`train = dev[dev.site < 6]
valid = dev[dev.site >= 6]
features = ["temperature", "load"]
X_train, y_train = train[features], train.target
X_valid, y_valid = valid[features], valid.target
`,
  'D03.3':`from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = make_moons(n_samples=500, noise=.25, random_state=0)
train, valid, yt, yv = train_test_split(X, y, test_size=.2, stratify=y, random_state=42)
grid = [(c,g) for c in (.1,1,100) for g in ("scale",.1,10)]
scores = {}`,
  'D11.2':`import torch
torch.manual_seed(42)
X = torch.randn(100, 10)
y = (X[:, 0] > X[:, 1]).long()
X_train, X_valid, y_train, y_valid = X[:80], X[80:], y[:80], y[80:]
accuracies = []`,
  'D14.3':`from sklearn.datasets import make_moons
X, _ = make_moons(n_samples=500, noise=.07, random_state=42)`,
  'D15.3':`start, wall, goal = (0,0), (1,1), (2,2)
actions = [(1,0),(-1,0),(0,1),(0,-1)]
gamma = .9`,
  'D15.4':'# Reuse the transition function and optimal policy from D15.3.\nepisodes = 10000',
  'D16.3':`import numpy as np
from sklearn.datasets import make_blobs
from sklearn.model_selection import train_test_split
X, y = make_blobs(n_samples=300, centers=3, n_features=2, random_state=42)
rng = np.random.default_rng(42)
X_train, X_valid, y_train, y_valid = train_test_split(X, y, test_size=.2, stratify=y, random_state=42)`,
  'D16.4':'# Continue with the D16.3 loss function and parameters.\nepsilon = 1e-5',
  'D16.5':'# Continue with the D16.3 fit function.\nwidths = [4,16,64]',
  'D17.3':fashion.replace('# TODO build the MLP, log each epoch, and save your checkpoint.', ''),
  'D17.4':'# Keep a clean validation loader and reuse the D17.3 architecture.',
  'D17.5':'# Start from the D17.3 model. Introduce and catch each defect separately.',
  'D18.3':`import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import make_pipeline
train, valid = pd.read_csv("train.csv"), pd.read_csv("validation.csv")
X_train, y_train = train.text, train.target
X_valid, y_valid = valid.text, valid.target`,
  'D18.4':'import torch\ntorch.manual_seed(42)\nX = torch.randn(2, 5, 8)',
  'D20.3':`from sklearn.datasets import make_classification
X,y = make_classification(n_samples=400, n_features=330, n_informative=30,
                          n_redundant=0, random_state=42)
from sklearn.model_selection import train_test_split
X_train, X_reserved, y_train, y_reserved = train_test_split(X,y,train_size=200,stratify=y,random_state=42)
strengths = [.01, .1, 1, 10, 100]`,
  'D21.4':'from itertools import product\nassignments = list(product([0,1], repeat=4))',
  'D22.3':'import heapq, random\nsize = 30\nstart, goal = (0, 0), (29, 29)\nseeds = range(5)',
  'D22.4':'clues = {(0,0):1, (0,1):2, (0,2):3, (0,3):4, (1,0):3, (2,1):4}',
  'D24.4':'import torch\nfrom torch import nn\ntorch.manual_seed(42)\nX = torch.randn(2, 6, 8)',
  'D25.3':'# Rebuild your chosen workflow from scratch.'
}
const calculations = new Set('01.1 02.1 02.2 03.1 03.2 04.1 04.2 04.3 08.1 08.2 09.1 10.1 10.2 13.1 13.2 13.3 14.1 14.2 14.4 15.1 15.2 16.1 16.2 17.1 17.2 18.1 18.2 20.1 20.5 21.1 21.3 22.1 22.2 24.1 24.2 24.3 26.1 26.2 26.3 26.4 26.5 02.P1 02.P2 03.P2 04.P1 04.P2 09.P1 09.P2 10.P1 11.P1 14.P2 15.P1 15.P2 15.P3 16.P2 17.P1 17.P2 18.P1 20.P1 20.P2 21.P1 21.P2 24.P2'.split(' '))
const olympiad = new Set(['D14.5','D15.5','D24.P1','D25.4','D26.1','D26.4','D26.6'])
const introductory = new Set(['D01.1','D02.1','D07.2','D09.1','D11.1','D17.2','D18.1','D27.2'])
const reading:Record<string,keyof typeof readings>={
  'D01.1':'R4','D01.2':'R4','D01.3':'R12','D03.3':'R18','D09.2':'R17','D11.2':'R8','D12.2':'R17',
  'D12.3':'R16','D13.3':'R4','D13.4':'R13','D13.5':'R13','D18.3':'R9','D13.1':'R13','D13.2':'R4','D14.1':'R20','D14.3':'R20',
  'D14.4':'R13','D16.4':'R24','D17.5':'R8','D18.4':'R15','D19.4':'R16',
  'D19.2':'R9','D20.3':'R16','D20.4':'R16','D23.3':'R16','D24.5':'R9','D26.4':'R13'
}

export function expand(row:Exercise) {
  const {id,title,label,time,criteria,prompt,solution,explanation,example,hints,mistake,exit}=row
  const day=id.slice(0,3)
  const plan=plans[day]
  const project=/^D(12\.|19\.[1-4]|23\.[234])/.test(id)
  const seed=starters[id]??(project?'# Continue the '+day+' project with the same split and evaluation metric.':undefined)
  const starter=seed && seed+'\n# TODO '+title+'\n'
  const numeric=calculations.has(id.slice(1))
  const difficulty=olympiad.has(id)?'Olympiad':introductory.has(id)?'Introductory':
    starter||day==='D26'||/^(D02.3|D04.3|D13.4|D20.2|D22.P2|D16.P1)$/.test(id)?'Advanced':'Intermediate'
  return lesson(id,title,Number(time.split('–')[0]),label,difficulty,{
    objective:title+'.',refresher:plan.refresher,explanation,example,hints,solution,mistake,exit,prompt,starter,
    reading:reading[id]??plan.resources[0] as keyof typeof readings,
    type:starter?'code':numeric?'calculation':'theory',
    fields:starter?{source:'python',report:'text'}:calculationSchema(id)??{reasoning:'text',answer:'text'},
    criteria:{
      setup:starter?'Identify inputs, expected outputs and a reproducible test case.':
        numeric?'Define the quantities and write the governing equation before substitution.':'State the claim and the assumptions it needs.',
      method:criteria[0],
      result:criteria[1],
      check:starter?'Show a run or failing case and explain what the evidence establishes.':
        numeric?'Verify the result by substitution, bounds, dimensions or a second method.':'Justify the conclusion with a valid argument or a checked counterexample.'
    }
  })
}
