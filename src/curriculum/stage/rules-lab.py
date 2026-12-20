facts = {'A','B'}
rules = [({'A','B'},'C'),({'C'},'D'),({'D','B'},'E'),({'E'},'C')]
while True:
    new = {out for needed,out in rules if needed <= facts} - facts
    if not new:
        break
    print(sorted(new))
    facts.update(new)
print(sorted(facts))
