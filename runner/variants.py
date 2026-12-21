"""Deterministic synthetic 8x8 grayscale strips, independent of the text paper."""
from pathlib import Path
import csv
import numpy as np


def strips(edition=0):
    rng = np.random.default_rng(1919 + edition)
    header = ['ID'] + [f'p{i}' for i in range(64)]
    for train in (True, False):
        ids = []
        with open('train.csv' if train else 'test.csv', 'w', newline='') as file:
            writer = csv.writer(file)
            writer.writerow(header + (['label'] if train else []))
            for index in range(96 if train else 24):
                key = ('R' if train else 'I') + str(index+1)
                ids.append(key)
                label = int(rng.integers(2)) if train else (index*7 % 13 < 6)
                if edition and not train:
                    label = ((index * (5, 7, 11, 13)[edition % 4] + 5 * edition) % 24 < 12)
                img = rng.integers(0, 45 + (edition % 4) * 8, (8,8))
                pos = rng.integers(1,6)
                if label:
                    img[:,pos:pos+2] += 180
                else:
                    img[pos:pos+2,:] += 180
                writer.writerow([key]+img.flatten().tolist()+([label] if train else []))
    Path('sample_submission.csv').write_text('ID,label\n'+''.join(k+',\n' for k in ids))
    return ids
