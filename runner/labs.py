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

    verify_fashion(root)
    pool = TrainingOnly(str(root), train=True, transform=ToTensor(), download=False)
    return torch.utils.data.Subset(pool, range(2000)) if mode == 'quick' else pool


def verify_fashion(root):
    for name, digest in [
        ('train-images-idx3-ubyte', 'c59f468a2f672dc815687fe0f83887768d799fd8a3f3276145d20f83aa44d888'),
        ('train-labels-idx1-ubyte', 'bad3541b69d912435c50bb6ba87bec294ff4f6a2e1246121d8633921760443d9'),
    ]:
        if checksum(root / name) != digest:
            raise OSError('FashionMNIST checksum failed. Run preparation again.')


def checksum(path):
    with path.open('rb') as file:
        return hashlib.file_digest(file, 'sha256').hexdigest()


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


def adult_inputs(root):
    inputs = root / 'adult-v1' / 'inputs'
    for file, digest in [
        ('train.csv', 'ce78df0831399fe304c975a0bdbd5ecd6b58b8d28bb3d2112cb2ace13d0d5d88'),
        ('test.csv', 'b7866bd2463611177073a3e47a15d8bc58e89aafcd1e2458b1dcfa371ac853f7')
    ]:
        if checksum(inputs / file) != digest:
            raise OSError('Adult checksum failed. Repeat preparation or select Quick.')
    return inputs


def prepare(task, mode='quick', cache=None):
    """Rebuild the curriculum's deterministic offline inputs for this project."""
    day = task[:3]
    if day == 'D06':
        return table()
    if day == 'D12' and mode == 'full':
        import shutil
        try:
            inputs = adult_inputs(cache)
        except FileNotFoundError as error:
            raise OSError('Run runner/prepare_adult.py online or select Quick.') from error
        for name in ('train.csv', 'test.csv'):
            shutil.copyfile(inputs / name, name)
        ids = list(map(str, range(16281)))
        with open('sample_submission.csv', 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(['ID', 'target'])
            writer.writerows((key, 0) for key in ids)
        return ids
    train, test = [], []
    if day == 'D12':
        header = ['ID', 'age', 'sector']
        for i in range(200):
            age = 20 + i % 41
            row = [str(i), age, '' if i % 11 == 0 else str(i % 3)]
            if i < 160:
                train.append(row + [int((age > 40) != (i % 7 == 0))])
            else:
                test.append(row)
    elif task == 'D18.3':
        header = ['ID', 'text', 'suffix']
        words = 'today here again nearby now often later soon sometimes yesterday'.split()
        for i, word in enumerate(words):
            for topic in ['orbit', 'recipe', 'stadium', 'violin']:
                rows = train if i < 8 else test
                rows.append([topic[0] + str(i), f'{topic} {word}', word, topic])
    elif day == 'D19':
        header = ['ID', 'text', 'template']
        words = 'rain cloud piano drum train bus plum pear'.split()
        templates = ['think about {}', 'the {} is here', 'notice this {}', 'tell me about {}',
                     'remember that {}', 'look at the {}', 'another {} today', 'a story about {}']
        for i, template in enumerate(templates):
            for j, word in enumerate(words):
                row = [f'm{i*8+j}', template.format(word), i]
                if i < 6:
                    train.append(row + [['weather', 'music', 'transport', 'fruit'][j//2]])
                else:
                    test.append(row)
    elif day == 'D23':
        header = ['ID', 'site', 'temperature', 'load']
        for i in range(300):
            row = [str(i), i % 10, 7*i % 31, i*i % 17]
            if i % 10 < 8:
                train.append(row + [int(sum(row[2:]) > 26)])
            else:
                test.append(row)
    else:
        return []

    def write(name, columns, rows):
        with open(name, 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(columns)
            writer.writerows(rows)

    write('train.csv', header + ['target'], train)
    if day == 'D18':
        write('validation.csv', header + ['target'], test)
        return []
    write('test.csv', header, test)
    ids = [row[0] for row in test]
    write('sample_submission.csv', ['ID', 'target'], [(key, train[0][-1]) for key in ids])
    return ids
