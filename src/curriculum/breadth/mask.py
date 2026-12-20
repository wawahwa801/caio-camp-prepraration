import numpy as np

B,T,H,D = 2,4,2,4
x = np.random.default_rng(4).normal(size=(B,H,T,D))
def attend(v, broken=False):
    score = v @ v.swapaxes(-1,-2) / np.sqrt(D)
    assert score.shape == (B,H,T,T)
    block = np.triu(np.ones((T,T),dtype=bool),1)
    # Setting a forbidden score to zero leaks information.
    score = np.where(block, 0 if broken else -np.inf, score)
    exp = np.exp(score - score.max(axis=-1,keepdims=True))
    weights = exp / exp.sum(axis=-1,keepdims=True)
    return (weights @ v).transpose(0,2,1,3).reshape(B,T,H*D)

changed = x.copy()
changed[:,:,-1,:] += 10
for bug in (True,False):
    a = attend(x,bug)
    b = attend(changed,bug)
    delta = np.max(np.abs(a[:,:-1]-b[:,:-1]))
    print('broken' if bug else 'fixed',a.shape,'earlier change',delta)
    if not bug:
        np.testing.assert_allclose(a[:,:-1],b[:,:-1])
