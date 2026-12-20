"""Regenerate offline views with the existing sklearn environment."""
import json
from pathlib import Path
import numpy as np
from scipy.optimize import minimize
from scipy.spatial.distance import cdist
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE

t = np.linspace(0, 2.4*np.pi, 12)
X = np.stack([np.cos(t), np.sin(t), t/4], axis=1)

def graph_view(k):
    # Small full-pair UMAP illustration, local radii and fuzzy union.
    dist = cdist(X,X)
    P = np.zeros_like(dist)
    for i,row in enumerate(dist):
        js = np.argsort(row)[1:k+1]
        offsets = row[js]-row[js[0]]
        lo,hi=0.,100.
        for _ in range(60):
            scale=(lo+hi)/2
            if np.exp(-offsets/scale).sum()<np.log2(k):
                lo=scale
            else:
                hi=scale
        P[i,js]=np.exp(-offsets/scale)
    P=P+P.T-P*P.T
    def loss(z):
        d=cdist(z.reshape(-1,2),z.reshape(-1,2))
        q=1/(1+1.57694*d**1.79012)
        return -np.triu(P*np.log(q)+(1-P)*np.log(1-q+1e-12),1).sum()
    return minimize(loss,np.random.default_rng(9).normal(size=24),method='L-BFGS-B').x.reshape(-1,2)

views={'Original':X,'PCA':PCA(2).fit_transform(X)}
for n in [3,6]:
    views['t-SNE '+str(n)]=TSNE(perplexity=n,random_state=9,method='exact').fit_transform(X)
    views['UMAP '+str(n)]=graph_view(n)
Path(__file__).with_name('views.json').write_text(json.dumps({k:v.astype(float).round(5).tolist() for k,v in views.items()}))
