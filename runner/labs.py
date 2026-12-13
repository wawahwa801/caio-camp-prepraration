import csv
import hashlib
import random
from pathlib import Path


def table():
    rng = random.Random(42)
    ids = []
    for test, count in [(False, 240), (True, 40)]:
        with open('test.csv' if test else 'train.csv', 'w', newline='') as file:
            writer = csv.writer(file)
            writer.writerow(['ID', 'length', 'mass', 'color'] + ([] if test else ['target']))
            for i in range(count):
                key = f'{"T" if test else "R"}{i:04}'
                length, mass = rng.randrange(100), rng.randrange(50)
                color = rng.choice(['red', 'blue', 'green'])
                target = int(length + mass + 25*(color == 'red') + rng.gauss(0, 14) > 87)
                if test:
                    ids.append(key)
                    if i == 0:
                        color = 'orange'
                writer.writerow([key, length if i % 11 else '', mass, color if i % 13 != 1 else '']
                                + ([] if test else [target]))
    return ids


def fashion(root, mode):
    import torch
    from torch.utils.data import TensorDataset
    if mode == 'fallback':
        labels = torch.arange(1000) % 10
        images = torch.rand(1000, 1, 28, 28) * .2
        for i, label in enumerate(labels):
            images[i, :, label*2:label*2+2] += .8
        return TensorDataset(images, labels)

    from torchvision.datasets import FashionMNIST
    from torchvision.transforms import ToTensor

    class TrainingOnly(FashionMNIST):
        def _check_exists(self):
            return True  # Only the two verified training files are installed.

        @property
        def raw_folder(self):
            return str(root)

    for name, digest in [
        ('train-images-idx3-ubyte', 'c59f468a2f672dc815687fe0f83887768d799fd8a3f3276145d20f83aa44d888'),
        ('train-labels-idx1-ubyte', 'bad3541b69d912435c50bb6ba87bec294ff4f6a2e1246121d8633921760443d9'),
    ]:
        if hashlib.sha256((root / name).read_bytes()).hexdigest() != digest:
            raise OSError('FashionMNIST checksum failed. Run preparation again.')
    pool = TrainingOnly(str(root), train=True, transform=ToTensor(), download=False)
    return torch.utils.data.Subset(pool, range(2000)) if mode == 'quick' else pool


def check(project, g, ids):
    if project == 'D06.4':
        with open('submission.csv', newline='') as file:
            rows = list(csv.reader(file))
        assert rows and rows[0] == ['ID', 'target'], 'Expected ID,target header'
        assert all(len(r) == 2 and r[1] in ('0', '1') for r in rows[1:]), 'Expected binary predictions'
        assert [r[0] for r in rows[1:]] == ids, 'Check ID order, duplicates and row count'
        return '40 predictions in source order'
    if project.startswith('D06'):
        import numpy as np
        key = 'scores' if project == 'D06.2' else 'result'
        result = g[key]
        for field in (['test_score'] if key == 'scores' else ['train_score', 'test_score', 'fit_time']):
            values = np.asarray(result[field] if isinstance(result, dict) else result)
            assert values.shape == (5,) and np.isfinite(values).all(), f'Expected five finite {field} values'
            assert (values >= 0).all() and (field == 'fit_time' or (values <= 1).all()), field
        return 'Five valid fold records for the last estimator'
    import torch
    if project == 'D05.5':
        assert sorted(g['rates']) == [1e-4, 1e-3, 1e-2] and g['patience'] == 3, 'Check rates and patience'
        import math
        rows = g['sweep']
        assert sorted(r[0] for r in rows) == sorted(g['rates']), 'Record one row per rate'
        for rate, seed, best_epoch, loss, stop in rows:
            assert seed == 42 and 1 <= best_epoch <= stop and 0 <= loss and math.isfinite(loss), 'Check sweep row'
            assert stop - best_epoch <= 3, 'Check stopping patience'
        return 'Three valid sweep records'
    model = g['model']
    x = torch.zeros(4, 20) if project == 'D05.2' else torch.zeros(4, 1, 28, 28)
    if project == 'D05.3':
        import copy
        model = copy.deepcopy(model)
        model.load_state_dict(torch.load('model.pt', weights_only=True))
    with torch.no_grad():
        out = model(x)
        assert out.shape == (4, 3 if project == 'D05.2' else 10), f'Unexpected shape {out.shape}'
        assert torch.isfinite(out).all(), 'Non-finite scores'
    return f'Finite logits {tuple(out.shape)}'
