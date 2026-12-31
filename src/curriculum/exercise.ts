import requiredCriteria from './requiredCriteria.json'
import {imageData} from './starters'
import {calculationSchema} from './calculations'
import {lesson, type readings} from './lesson'
import {labs} from '../labs'
import {plans} from './plans'
import type {Problem} from '../contracts'

export interface Exercise {
  id:string
  prerequisites:string
  objective:string
  title:string
  difficulty:Problem['difficulty']
  step:string
  walkthrough:string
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
  'D13.7':`import pandas as pd

raw = pd.DataFrame({
    "parcel": list("ABBCDEFGHI"),
    "distance": [" 1500 m ", "3 KM", "3 KM", "?", "0m", "-2 km", "90 km", "invalid", " 500M", "?"],
    "split": ["train"] * 6 + ["valid"] * 4,
})
print(raw)
`,
  'D13.9':`import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

trips = pd.DataFrame({
    "depot": list("ABC") * 4,
    "rain": [0, 0, 1, 1] * 3,
    "rush": [0, 1, 0, 1] * 3,
    "minutes": [11, 16, 15, 25, 12, 17, 13, 26, 13, 15, 14, 27],
})
print(trips)
`,
  'D12.1':frame+`for df in (dev, test):
    df['sector'] = df.sector.astype('str').astype(object)
from sklearn.model_selection import train_test_split
X_train, X_valid, y_train, y_valid = train_test_split(
    dev.drop(columns=["ID","target"]), dev.target,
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
  'D17.3':imageData,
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
  'D22.3':'import heapq, random\nsize = 30\nstart, goal = (0, 0), (29, 29)\nseeds = range(5)\n# For map checks, expose your solver as probe_grid(walls, weight).\n# Return a cost or float("inf") if the goal is unreachable.',
  'D22.4':'clues = {(0,0):1, (0,1):2, (0,2):3, (0,3):4, (1,0):3, (2,1):4}',
  'D24.4':'import torch\nfrom torch import nn\ntorch.manual_seed(42)\nX = torch.randn(2, 6, 8)',
  'D25.3':'# Rebuild your chosen workflow from scratch.'
}
const reading:Record<string,keyof typeof readings>={
  'D01.P4':'R12','D01.P5':'R2','D03.P7':'R18','D05.P5':'R24','D06.P6':'R17','D08.P8':'R6',
  'D11.P5':'R8','D12.P2':'R16','D12.P4':'R16','D12.P5':'R17','D14.P8':'R20','D16.P6':'R24',
  'D19.P2':'R22','D19.P3':'R16','D19.P4':'R7','D19.P5':'R16','D19.P6':'R16','D20.P7':'R16',
  'D23.P1':'R16','D23.P2':'R17','D23.P4':'R16','D23.P5':'R16',
  'D26.P1':'R12','D26.P2':'R12','D26.P3':'R13','D26.P4':'R12','D26.P5':'R12','D26.P6':'R12',
  'D27.P3':'R2','D27.P4':'R2',
  'D01.P1':'R12','D01.P2':'R12','D01.P3':'R2','D05.P1':'R24','D05.P4':'R8','D06.P1':'R16',
  'D11.P3':'R8','D14.P6':'R20','D14.P7':'R13','D27.P2':'R2',
  'D04.P3':'R13','D11.P2':'R8','D14.P4':'R20','D14.P5':'R13','D20.P3':'R16','D24.P4':'R9',
  'D01.1':'R4','D01.2':'R4','D01.3':'R12','D03.3':'R18','D09.2':'R17','D11.2':'R8','D12.2':'R17',
  'D13.6':'R17','D13.7':'R9','D13.9':'R16','D13.10':'R16',
  'D13.P7':'R9','D13.P8':'R17','D13.P9':'R9','D14.P10':'R20','D20.P8':'R13',
  'D12.3':'R16','D18.3':'R9','D14.1':'R20','D14.3':'R20',
  'D14.P1':'R20','D14.4':'R13','D16.4':'R24','D17.5':'R8','D18.4':'R15','D19.4':'R16',
  'D19.2':'R9','D20.3':'R16','D20.4':'R16','D23.3':'R16','D24.5':'R9','D26.4':'R13'
}

// D05 and D06 have dedicated practical lessons instead of entries in plans.
const practicalDays:Record<string,Pick<typeof plans[string],'resources'|'refresher'>>={
  D05:{resources:['R7'],refresher:'A batch contains examples. The forward pass computes predictions and backward accumulates derivatives for the optimizer.'},
  D06:{resources:['R9'],refresher:'Fit each preprocessing step on training rows. Evaluate the frozen pipeline on unseen rows using the same metric across candidates.'}
}
export function expand(row:Exercise) {
  const {id,title,label,time,criteria,prompt,solution,explanation,example,hints,mistake,exit}=row
  const specific: string[]|undefined=requiredCriteria[id as keyof typeof requiredCriteria]
  const day=id.slice(0,3)
  const plan=plans[day]??practicalDays[day]
  const project=labs[id]?.group
  const seed=starters[id]??(project?'# Continue the '+day+' project with the same split and evaluation metric.':undefined)
  const starter=seed && seed+'\n# TODO '+title+'\n'
  const numeric=!!calculationSchema(id)
  return lesson(id,title,Number(time.split('–')[0]),label,row.difficulty,{
    step:row.step,walkthrough:row.walkthrough,
    objective:row.objective,prerequisites:row.prerequisites,refresher:({
      'D26.1':'The data term can be flat in a direction v. Compare the curvature contributed by the squared length penalty in that same direction.',
      'D21.2':'In A → C ← B, the arrows meet at C. In the D04 lamp example, knowing one cause changed your belief about the other after you saw the light.'
    } as Record<string,string>)[id]??plan.refresher,explanation,example,hints,solution,mistake,exit,prompt,starter,
    reading:reading[id]??plan.resources[0] as keyof typeof readings,
    type:starter?'code':numeric?'calculation':'theory',
    fields:starter?{source:'python',report:'text'}:calculationSchema(id)??{reasoning:'text',answer:'text'},
    criteria:{
      setup:specific?.[0]??(starter?'Identify inputs, expected outputs and a reproducible test case.':
        numeric?'Define the quantities and write the governing equation before substitution.':'State the claim and the assumptions it needs.'),
      method:criteria[0],
      result:criteria[1],
      check:specific?.[1]??(starter?'Show a run or failing case and explain what the evidence establishes.':
        numeric?'Verify the result by substitution, bounds, dimensions or a second method.':'Justify the conclusion with a valid argument or a checked counterexample.')
    }
  })
}
