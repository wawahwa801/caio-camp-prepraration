"""Output checks for the extended curriculum. These do not assign rubric credit."""
import csv
import io
import math
from pathlib import Path

TOPICS = ('weather', 'music', 'transport', 'fruit')


def submission(task, source, ids):
    rows = list(csv.reader(io.StringIO(source), strict=True))
    assert rows and rows[0] == ['ID', 'target'], 'Expected exactly ID,target'
    classes = TOPICS if task.startswith('D19') else ('0', '1')
    assert all(len(row) == 2 and row[1] in classes for row in rows[1:]), f'Expected labels from {classes}'
    assert ids and [row[0] for row in rows[1:]] == ids, 'Check missing, repeated or reordered IDs'
    return [row[1] for row in rows[1:]]


def score(task, predictions, ids):
    # Derive labels only on explicit final scoring. No labels in the test frame.
    def label(key):
        if task.startswith('D19'):
            return TOPICS[int(key[1:]) % 8 // 2]
        i = int(key)
        if task.startswith('D12'):
            return str(int((20+i % 41 > 40) != (i % 7 == 0)))
        return str(int(7*i % 31 + i*i % 17 > 26))
    from sklearn.metrics import f1_score
    return float(f1_score([label(key) for key in ids], predictions, average='macro'))


def unit(value):
    assert 0 <= float(value) <= 1, f'Expected score between 0 and 1, got {value}'
    return float(value)


def nonnegative(value):
    assert math.isfinite(value) and value >= 0, f'Expected finite nonnegative value, got {value}'


def check_task(task, g, result):
    try:
        return validate(task, g, result)
    except KeyError as error:
        raise AssertionError(f'Missing output or key {error}. See the Test instructions.') from error


def validate(task, g, result):
    if task == 'D03.3':
        result['grid'] = [[unit(g['scores'][c, gamma]) for gamma in ('scale', .1, 10)]
                          for c in (.1, 1, 100)]
        return 'Nine validation scores'
    if task == 'D11.2':
        import torch
        with torch.no_grad():
            out = g['model'](torch.zeros(4, 10))
            assert out.shape == (4, 2) and torch.isfinite(out).all(), 'Expected four pairs of logits'
        assert len(g['accuracies']) == 3, 'Record one accuracy per epoch'
        for value in g['accuracies']:
            unit(value)
        return 'Two output scores and three epoch metrics'
    if task in ('D12.1', 'D19.1', 'D19.2', 'D19.4', 'D23.4'):
        from sklearn.metrics import f1_score, confusion_matrix
        import numpy as np
        key = {'D19.2':'valid_pred', 'D19.4':'stress_pred', 'D23.4':'valid_pred'}.get(task, 'baseline_pred')
        y, pred = g['y_valid'], g[key]
        assert len(y) and len(y) == len(pred) and set(pred) <= set(g['y_train']), 'Check validation rows and classes'
        if task == 'D12.1':
            assert set(pred) == {g['y_train'].mode().iloc[0]}, 'Use the training majority'
        if task in ('D19.2', 'D23.4'):
            assert np.array_equal(g['confusion'], confusion_matrix(y, pred)), 'Check confusion counts and label order'
        if task == 'D19.4':
            clean, stress = list(g['X_valid']), list(g['stressed'])
            assert clean == list(g['valid'].text) and len(clean) == len(stress) and clean != stress, 'Modify only a validation copy'
        if task == 'D23.4':
            ids = g['worst_ids']
            assert len(ids) == len(set(ids)) == 5 and set(ids) <= set(g['valid'].ID), 'Use five distinct validation IDs'
        return f'{len(y)} rows · macro F1 {f1_score(y, pred, average="macro"):.4f}'
    if task == 'D12.2':
        from sklearn.pipeline import Pipeline
        assert isinstance(g['pipeline'], Pipeline), 'Provide a fitted sklearn pipeline'
        frame = g['X_valid'].copy()
        frame['sector'] = frame.sector.astype(object)
        frame.iloc[0, frame.columns.get_loc('sector')] = 'new'
        values = g['pipeline'].predict(frame)
        assert len(values) == len(frame) and set(values) <= {0, 1}, 'Expected one binary label per row'
        return 'Predicts on validation data including an unknown sector'
    if task == 'D12.3':
        models = g['comparison']
        assert len(models) >= 3 and len({len(rows) for rows in models.values()}) == 1, 'Use three models and matching fold counts'
        for rows in models.values():
            assert len(rows) >= 2, 'Use at least two folds'
            for f1, balanced in rows:
                unit(f1)
                unit(balanced)
        return 'Paired metric rows for three or more models'
    if task in ('D12.4', 'D23.3'):
        rows = g['experiments']
        assert len(rows) >= 2 and len({r[0] for r in rows}) >= 2, 'Describe two distinct changes'
        for change, metric, third, fourth in rows:
            assert str(change).strip(), 'Name each change'
            unit(metric)
            nonnegative(third)
            (unit if task == 'D12.4' else nonnegative)(fourth)
        return 'Two distinct experiment records'
    if task in ('D12.5', 'D23.2'):
        return 'CSV format'  # The kernel checks the file against the original IDs.
    if task == 'D14.3':
        counts = []
        for name in ('kmeans', 'gmm', 'dbscan'):
            labels = list(g['clusters'][name])
            assert len(labels) == 500 and all(math.isfinite(x) for x in labels), f'{name} needs 500 labels'
            counts.append(f'{name} {len(set(labels)-{-1})}')
        return 'Clusters excluding noise · '+', '.join(counts)
    if task == 'D15.3':
        for row in range(3):
            for col in range(3):
                if (row, col) == (1, 1):
                    continue
                expected = [0, 1, .86, .734, .6206][4-row-col]
                actual = g['values'][row, col]
                assert abs(actual-expected) < 1e-5, f'{row,col} expected {expected}, got {actual}'
        return 'All eight state values match the entry-reward convention'
    if task == 'D15.4':
        path = list(map(tuple, g['path']))
        assert len(g['returns']) == 10000 and all(map(math.isfinite, g['returns'])), 'Expected 10,000 returns'
        assert path and path[0] == (0,0) and path[-1] == (2,2), 'Check path endpoints'
        for (a,b), (x,y) in zip(path,path[1:]):
            assert 0 <= x < 3 and 0 <= y < 3 and (x,y) != (1,1) and abs(a-x)+abs(b-y) == 1, f'Invalid step to {x,y}'
        return f'Valid path of {len(path)-1} steps · shortest length 4'
    if task == 'D16.3':
        import numpy as np
        width = g['W1'].shape[1]
        assert width > 0
        for name, shape in [('W1',(2,width)), ('W2',(width,3)), ('b1',(width,)), ('b2',(3,))]:
            value = np.asarray(g[name])
            shapes = [shape, (1,*shape)] if name.startswith('b') else [shape]
            assert value.shape in shapes and np.isfinite(value).all(), f'{name} expected {shape}, got {value.shape}'
        losses = g['losses']
        assert len(losses) >= 2 and losses[-1] < losses[0], 'Check loss reduction on the easy dataset'
        for loss in losses:
            nonnegative(loss)
        return 'Parameter shapes and declining loss'
    if task == 'D16.4':
        for name in ('W1[0,0]', 'W2[0,1]', 'b1[0]'):
            analytic, estimate = g['gradients'][name]
            delta = abs(analytic-estimate)
            tol = max(1e-8, 1e-5*(abs(analytic)+abs(estimate)))
            assert math.isfinite(delta) and delta <= tol, f'{name} discrepancy {delta:.3g} exceeds tolerance {tol:.3g}'
        return 'Three derivatives agree within tolerance'
    if task == 'D16.5':
        for width in (4,16,64):
            train, valid = g['curves'][width]
            assert len(train) == len(valid) >= 2, f'Check series lengths at width {width}'
            for value in [*train, *valid]:
                nonnegative(value)
        return 'Paired loss curves at three widths'
    if task.startswith('D17'):
        if task == 'D17.4':
            for key in ('baseline', 'augmented'):
                unit(g['ablation'][key])
            return 'Two validation accuracies'
        import copy
        import torch
        from torch import nn
        model = copy.deepcopy(g['model'])
        if task == 'D17.3':
            assert Path('model.pt').is_file(), 'Save model.pt'
            model.load_state_dict(torch.load('model.pt', map_location='cpu', weights_only=True))
            model.eval()
        assert not any(layer.training for layer in model.modules()), 'Call model.eval()'
        conv = [(m.in_channels,m.out_channels,m.kernel_size,m.padding) for m in model.modules() if isinstance(m,nn.Conv2d)]
        assert conv == [(1,16,(3,3),(1,1)), (16,32,(3,3),(1,1))], 'Check convolution widths, filters and padding'
        with torch.no_grad():
            y = model(torch.zeros(4,1,28,28))
            assert y.shape == (4,10) and torch.isfinite(y).all(), 'Expected 4 × 10 logits'
            assert not ((y >= 0).all() and torch.allclose(y.sum(1), torch.ones(4))), 'Return raw scores before softmax'
        return 'CNN dimensions and finite raw logits'
    if task == 'D18.3':
        from sklearn.metrics import f1_score
        scores = []
        for name in ('logistic', 'nb'):
            pred = g['predictions'][name]
            assert len(pred) == 8 and set(pred) <= set(g['y_train']), 'Expected eight topic predictions'
            scores.append(f'{name} {f1_score(g["y_valid"], pred, average="macro"):.4f}')
        return 'Synthetic macro F1 · '+', '.join(scores)
    if task in ('D18.4', 'D24.4'):
        import torch
        n = 5 if task == 'D18.4' else 6
        w, out = g['weights'], g['output']
        assert w.shape == (2,n,n) and out.shape[:2] == (2,n) and out.ndim == 3, 'Check attention and output shapes'
        assert torch.isfinite(out).all() and (w >= 0).all() and torch.allclose(w.sum(-1), torch.ones_like(w[:,:,0]), atol=1e-5), 'Check finite output and probability rows'
        allowed = g['allowed'] if n == 5 else torch.ones(n,n,dtype=torch.bool).tril()
        mask = torch.broadcast_to(allowed, w.shape)
        assert (~mask).any() and (w[~mask].abs() < 1e-6).all(), 'Mask blocked entries before softmax'
        if n == 6:
            for name in ('q_proj','k_proj','v_proj'):
                grad = g[name].weight.grad
                assert grad is not None and torch.isfinite(grad).all() and grad.abs().sum() > 0, f'Check gradient flow through {name}'
        return 'Attention shapes, normalized rows and masked entries'
    if task == 'D19.3':
        assert len(g['scores']) >= 2, 'Compare at least two settings'
        for value in g['scores']:
            unit(value)
        path = Path('model.joblib')
        assert path.is_file() and path.stat().st_size, 'Save a nonempty model.joblib'
        return 'Validation records and checkpoint file present'
    if task == 'D20.3':
        for c in (.01,.1,1,10,100):
            train, valid = g['scores'][c]
            unit(train)
            unit(valid)
        return 'Five train and CV means'
    if task == 'D21.4':
        # P(D=1|A=1) = .56 and P(D=1|A=0) = .38
        for name in ('posterior','enumerated'):
            assert abs(g[name] - .56/.94) <= 1e-6, f'Check normalization of {name}'
        return 'Elimination and enumeration agree with the reference'
    if task == 'D22.3':
        for seed in range(5):
            runs = g['searches'][seed]
            assert len(runs) == 3, 'Use all three heuristics'
            for cost, count in runs:
                assert cost >= 58 and 0 < count and math.isfinite(count), f'Check cost and expansion count at seed {seed}'
            assert runs[0][0] == runs[1][0] <= runs[2][0], f'Check optimal costs at seed {seed}'
        if 'probe_grid' not in g:
            return 'Reported costs agree. Map checks pending. Define probe_grid(walls, weight) and test again.'
        # Two barriers force a full return to row zero, then a final descent.
        barriers = {(r, 1) for r in range(29)} | {(r, 3) for r in range(1, 30)}
        for weight in (0, 1, 1.5):
            for walls, expected in [(barriers, 116), (barriers | {(29, 1)}, math.inf)]:
                cost = g['probe_grid'](walls.copy(), weight)
                assert cost == expected, f'Check the detour and unreachable cases for weight {weight}'
        return 'Reported costs agree. Detour and unreachable grid probes passed for all three weights.'
    if task == 'D22.4':
        rows = g['solution']
        assert len(rows) == 4 and all(len(r) == 4 and set(r)=={1,2,3,4} for r in [*rows,*zip(*rows)]), 'Check rows and columns'
        assert list(rows[0]) == [1,2,3,4] and rows[1][0] == 3 and rows[2][1] == 4, 'Check fixed clues'
        assert len(g['calls']) == 2 and min(g['calls']) > 0, 'Record both recursive call counts'
        return 'Latin square, clues and call counts'
    if task == 'D25.3':
        checks = g['checks']
        assert isinstance(checks,dict) and checks and all(bool(v) for v in checks.values()), 'Record passing named smoke checks'
        return f'{len(checks)} self-reported checks'
    raise ValueError('Missing task validator')
