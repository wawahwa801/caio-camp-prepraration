"""Compare three disposable editions, ignoring IDs when counting duplicate rows."""
import csv
from contextlib import chdir
from pathlib import Path
from tempfile import TemporaryDirectory

from delivery import trips
from variants import strips


def sample(project, edition):
    with TemporaryDirectory() as folder, chdir(folder):
        if project == 'images':
            strips(edition)
        else:
            trips(project, edition)
        def rows(name):
            return [tuple(row[1:]) for row in list(csv.reader(Path(name).read_text().splitlines()))[1:]]
        train, test = rows('train.csv'), rows('test.csv')
        assert all(len(row) == len(train[0]) - 1 for row in test)
        labels = None
        if project == 'images':
            def label(row):
                grid = [list(map(int, row[i:i+8])) for i in range(0, 64, 8)]
                return int(max(map(sum, zip(*grid))) > max(map(sum, grid)))
            assert all(label(r[:-1]) == int(r[-1]) for r in train)
            labels = [label(r) for r in test]
            assert sum(labels) == 12
        return set(train), set(test), labels


for topic in ['warmup', 'trip-paper', 'images']:
    samples = [sample(topic, n) for n in range(1, 4)]
    for i, j in [(0, 1), (0, 2), (1, 2)]:
        a, b, labels = samples[i]
        x, y, other = samples[j]
        assert a != x and b != y
        print(topic, i+1, j+1, 'common train', len(a & x), 'common test', len(b & y))
        if labels:
            hits = sum(u == v for u, v in zip(labels, other))
            assert hits < len(labels)
            print('Reused labels correct', hits, 'of', len(labels))
