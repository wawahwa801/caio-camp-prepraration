# Root MAX, then MIN, then MAX. Strict improvement preserves first ties.
moves = [[[3,4],[2,5]],[[-4,-3],[-1,-2]]]
def minimax(node, high, alpha, beta):
    if isinstance(node,int):
        return node, 1
    best = -float('inf') if high else float('inf')
    visits = 0
    for child in node:
        value,count = minimax(child,not high,alpha,beta)
        visits += count
        if high:
            best = max(best,value)
            alpha = max(alpha,best)
        else:
            best = min(best,value)
            beta = min(beta,best)
        if alpha >= beta:
            break
    return best, visits
for tree in [moves,moves[::-1]]:
    print(minimax(tree,True,-100,100))

edges = {'S':'AB','A':'G','B':'A'}
h = {'S':0,'A':0,'B':4,'G':0}
def beam(k):
    paths = ['S']
    while paths:
        for path in paths:
            if path[-1]=='G':
                return path
        candidates = [p+n for p in paths for n in edges.get(p[-1],'') if n not in p]
        paths = sorted(candidates,key=lambda p:(h[p[-1]],p))[:k]
print(beam(1))
