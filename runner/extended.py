"""Output checks for the extended curriculum. These do not assign rubric credit."""
from check_feedback import dimensions, mismatch, submission_rows
import math
from pathlib import Path

TOPICS = ('weather', 'music', 'transport', 'fruit')


def submission(task, source, ids):
    return submission_rows(source, ids, TOPICS if task.startswith('D19') else ('0', '1'))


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
        mismatch('Missing output or key', error, 'Not found', 'Check the variable name and dictionary keys in the task instructions.')


def validate(task, g, result):
    if task == 'D03.3':
        result['grid'] = [[unit(g['scores'][c, gamma]) for gamma in ('scale', .1, 10)]
                          for c in (.1, 1, 100)]
        return 'Nine validation scores'
    if task == 'D11.2':
        import torch
        with torch.no_grad():
            out = g['model'](torch.zeros(4, 10))
            dimensions('Logit shape', out, (4, 2))
            assert torch.isfinite(out).all(), 'Expected finite logits'
        if len(g['accuracies']) != 3:
            mismatch('Epoch history', '3 accuracies', len(g['accuracies']), 'Append one accuracy after each epoch.')
        for value in g['accuracies']:
            unit(value)
        return 'Two output scores and three epoch metrics'
    if task in ('D12.1', 'D19.1', 'D19.2', 'D19.4', 'D23.4'):
        from sklearn.metrics import f1_score, confusion_matrix
        import numpy as np
        key = {'D19.2':'valid_pred', 'D19.4':'stress_pred', 'D23.4':'valid_pred'}.get(task, 'baseline_pred')
        y, pred = g['y_valid'], g[key]
        if not len(y) or len(y) != len(pred):
            mismatch(key, f'{len(y)} validation predictions', len(pred), 'Predict once per validation row in the original order.')
        assert set(pred) <= set(g['y_train']), 'Check validation classes'
        if task == 'D12.1':
            assert set(pred) == {g['y_train'].mode().iloc[0]}, 'Use the training majority'
        if task in ('D19.2', 'D23.4'):
            reference = confusion_matrix(y, pred)
            actual = np.asarray(g['confusion'])
            if actual.shape != reference.shape:
                mismatch('Confusion matrix', reference.shape, actual.shape, 'Use the same label order on both axes.')
            if not np.array_equal(actual, reference):
                r, c = np.argwhere(actual != reference)[0]
                mismatch(f'Confusion matrix [{r}, {c}]', reference[r,c], actual[r,c], 'Rows represent true validation labels. Columns represent predicted labels.')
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
    if task in ('D13.7', 'D13.9'):
        import pandas as pd
        import numpy as np
        cleaning = task == 'D13.7'
        name = 'clean' if cleaning else 'predictions'
        frame = g[name]
        columns = ['parcel', 'km', 'missing'] if cleaning else ['raw', 'product']
        assert isinstance(frame, pd.DataFrame), f'Provide {name} as a pandas DataFrame'
        if list(frame) != columns:
            mismatch('Columns', columns, list(frame), 'Use the requested column names and order.')

        def compare(label, actual, expected, hint):
            values = np.asarray(actual, dtype=float)
            if values.shape != np.shape(expected):
                mismatch(label + ' shape', np.shape(expected), values.shape, hint)
            for index in np.argwhere(~np.isclose(values, expected, atol=1e-6, rtol=0)):
                key = tuple(index)
                mismatch(label + str(list(map(int, index))), np.asarray(expected)[key], values[key], hint)

        if cleaning:
            ids = list('ABCDEFGHI')
            if list(frame.parcel) != ids:
                mismatch('Parcel order', ids, list(frame.parcel), 'Remove only exact copies and keep the first occurrence.')
            compare('missing', frame.missing, [0,0,1,0,1,0,1,0,1], 'Record invalid values before filling. Zero is valid.')
            compare('km', frame.km, [1.5,3,1.5,0,1.5,90,1.5,.5,1.5], 'Use metres divided by 1000 and a median from valid training distances.')
            return 'Nine ordered parcels with correct units, flags and training median'
        assert frame.index.equals(pd.RangeIndex(12)), 'Keep the original trips index and order'
        # Each training pair contains a balanced grid. Omitting the interaction
        # projects its eight minutes onto the intercept and both main effects.
        offsets = np.tile([.5, 0, -.5], 4)
        compare('raw', frame.raw, np.tile([10,18,16,24], 3) + offsets, 'Fit the two original flags on the other depots only.')
        compare('product', frame['product'], np.tile([12,16,14,26], 3) + offsets, 'Use the same split, add the product and restore the original row order.')
        compare('scores', g['scores'], [[2,1.5],[2,0],[2,1.5]], 'Report mean absolute errors by held-out depot, raw before product.')
        return 'Twelve aligned predictions per model and three paired validation errors'
    if task == 'D14.3':
        counts = []
        for name in ('kmeans', 'gmm', 'dbscan'):
            labels = list(g['clusters'][name])
            if len(labels) != 500:
                mismatch(name, '500 labels', len(labels), 'Keep one assignment per input, including noise points.')
            assert all(math.isfinite(x) for x in labels), f'{name} needs finite labels'
            counts.append(f'{name} {len(set(labels)-{-1})}')
        return 'Clusters excluding noise · '+', '.join(counts)
    if task == 'D15.3':
        for row in range(3):
            for col in range(3):
                if (row, col) == (1, 1):
                    continue
                expected = [0, 1, .86, .734, .6206][4-row-col]
                actual = g['values'][row, col]
                if not abs(actual-expected) < 1e-5:
                    mismatch(f'values[{row}, {col}]', f'{expected} (absolute error < 0.00001)', actual, 'Check the terminal value and when the entry reward is paid.')
        return 'All eight state values match the entry-reward convention'
    if task == 'D15.4':
        path = list(map(tuple, g['path']))
        if len(g['returns']) != 10000:
            mismatch('Episode returns', 10000, len(g['returns']), 'Record one total per episode, including truncated episodes.')
        assert all(map(math.isfinite, g['returns'])), 'Expected finite returns'
        assert path and path[0] == (0,0) and path[-1] == (2,2), 'Check path endpoints'
        for (a,b), (x,y) in zip(path,path[1:]):
            assert 0 <= x < 3 and 0 <= y < 3 and (x,y) != (1,1) and abs(a-x)+abs(b-y) == 1, f'Invalid step to {x,y}'
        return f'Valid path of {len(path)-1} steps · shortest length 4'
    if task == 'D16.3':
        import numpy as np
        first = np.asarray(g['W1'])
        if first.ndim != 2 or first.shape[1] == 0:
            mismatch('W1 shape', '(2, hidden width)', first.shape, 'Use a two-dimensional weight matrix with a positive width.')
        width = first.shape[1]
        for name, shape in [('W1',(2,width)), ('W2',(width,3)), ('b1',(width,)), ('b2',(3,))]:
            value = np.asarray(g[name])
            shapes = [shape, (1,*shape)] if name.startswith('b') else [shape]
            if value.shape not in shapes:
                mismatch(name, ' or '.join(map(str, shapes)), value.shape, 'Match the input and output widths of adjacent layers.')
            assert np.isfinite(value).all(), f'{name} contains non-finite values'
        losses = g['losses']
        if len(losses) < 2 or not losses[-1] < losses[0]:
            mismatch('Loss reduction', 'Final loss below initial loss', [losses[0],losses[-1]] if len(losses) else 'No recorded losses',
                     'Record losses before and after training. Check the gradient sign and learning rate.')
        for loss in losses:
            nonnegative(loss)
        return 'Parameter shapes and declining loss'
    if task == 'D16.4':
        for name in ('W1[0,0]', 'W2[0,1]', 'b1[0]'):
            analytic, estimate = g['gradients'][name]
            delta = abs(analytic-estimate)
            tol = max(1e-8, 1e-5*(abs(analytic)+abs(estimate)))
            if not math.isfinite(delta) or delta > tol:
                mismatch(f'{name} discrepancy', f'absolute difference within tolerance {tol:.3g}', f'{delta:.3g} (analytic {analytic:.7g}, estimate {estimate:.7g})', 'Check the loss reduction and restore the original weight between perturbations.')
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
            dimensions('Logit shape', y, (4,10))
            assert torch.isfinite(y).all(), 'Expected finite logits'
            assert not ((y >= 0).all() and torch.allclose(y.sum(1), torch.ones(4))), 'Return raw scores before softmax'
        return 'CNN dimensions and finite raw logits'
    if task == 'D18.3':
        from sklearn.metrics import f1_score
        scores = []
        for name in ('logistic', 'nb'):
            pred = g['predictions'][name]
            if len(pred) != 8:
                mismatch(name, '8 topic predictions', len(pred), 'Predict on X_valid with this fitted text pipeline.')
            assert set(pred) <= set(g['y_train']), 'Use the training topic labels'
            scores.append(f'{name} {f1_score(g["y_valid"], pred, average="macro"):.4f}')
        return 'Synthetic macro F1 · '+', '.join(scores)
    if task in ('D18.4', 'D24.4'):
        import torch
        n = 5 if task == 'D18.4' else 6
        w, out = g['weights'], g['output']
        dimensions('Attention weights', w, (2,n,n))
        if out.shape[:2] != (2,n) or out.ndim != 3 or out.shape[-1] == 0:
            mismatch('Attention output', f'(2, {n}, feature width)', tuple(out.shape), 'Multiply attention weights by the value vectors.')
        assert torch.isfinite(out).all(), 'Check attention output for NaN or infinity'
        assert torch.isfinite(w).all() and (w >= 0).all(), 'Use finite nonnegative attention weights'
        sums = w.sum(-1)
        bad = ~torch.isclose(sums, torch.ones_like(sums), atol=1e-5)
        if bad.any():
            b, i = bad.nonzero()[0].tolist()
            mismatch(f'Attention row [{b}, {i}]', 'sum close to 1', sums[b,i].item(), 'Normalize over the key axis for each query.')
        allowed = g['allowed'] if n == 5 else torch.ones(n,n,dtype=torch.bool).tril()
        assert allowed.dtype == torch.bool, 'Use a boolean mask with True for visible keys'
        mask = torch.broadcast_to(allowed, w.shape)
        assert (~mask).any(), 'Your mask leaves every key visible'
        bad = (~mask) & (w.abs() >= 1e-6)
        if bad.any():
            point = tuple(bad.nonzero()[0].tolist())
            mismatch(f'Masked weight {point}', 'absolute value below 0.000001', w[point].item(), 'Block forbidden keys before applying softmax.')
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
        return 'Validation scores and nonempty model.joblib'
    if task == 'D20.3':
        for c in (.01,.1,1,10,100):
            train, valid = g['scores'][c]
            unit(train)
            unit(valid)
        return 'Five train and CV means'
    if task == 'D21.4':
        # P(D=1|A=1) = .56 and P(D=1|A=0) = .38
        for name in ('posterior','enumerated'):
            if not abs(g[name] - .56/.94) <= 1e-6:
                mismatch(f'Check normalization of {name}', 'absolute error ≤ 0.000001', f'error {abs(g[name] - .56/.94):.6g}',
                         'Sum the joint masses over both values of A before dividing. Apply the same evidence to both terms.')
        return 'Elimination and enumeration agree with the reference'
    if task == 'D22.3':
        for seed in range(5):
            runs = g['searches'][seed]
            assert len(runs) == 3, 'Use all three heuristics'
            for cost, count in runs:
                if not (cost >= 58 and count > 0 and math.isfinite(count)):
                    mismatch(f'Seed {seed}', 'cost ≥ 58 or infinity, positive expansion count', (cost, count),
                             'Count expanded nodes separately from the number of moves.')
            costs = [r[0] for r in runs]
            if not (costs[0] == costs[1] <= costs[2] and all(math.isinf(c) == math.isinf(costs[0]) for c in costs)):
                mismatch(f'Path costs · seed {seed}', 'Equal optimal costs and consistent reachability', costs,
                         'Use the same walls for each run. Stop when the goal leaves the queue.')
        if 'probe_grid' not in g:
            return 'Reported costs agree. Map checks pending. Define probe_grid(walls, weight) and test again.'
        # Two barriers force a full return to row zero, then a final descent.
        barriers = {(r, 1) for r in range(29)} | {(r, 3) for r in range(1, 30)}
        for weight in (0, 1, 1.5):
            for walls, expected in [(barriers, 116), (barriers | {(29, 1)}, math.inf)]:
                cost = g['probe_grid'](walls.copy(), weight)
                if cost != expected:
                    case = 'Unreachable goal' if math.isinf(expected) else 'Obstacle detour'
                    mismatch(f'{case} · weight {weight}', expected, cost, 'Check legal neighbors and what happens when the frontier empties.')
        return 'Reported costs agree. Detour and unreachable grid probes passed for all three weights.'
    if task == 'D22.4':
        rows = g['solution']
        if len(rows) != 4:
            mismatch('Grid height', '4 rows', len(rows), 'Return the entire grid after the final recursive call.')
        for axis, lines in [('Row', rows), ('Column', zip(*rows))]:
            for i, line in enumerate(lines, 1):
                if len(line) != 4 or set(line) != {1, 2, 3, 4}:
                    mismatch(f'{axis} {i}', '1, 2, 3 and 4 once each', list(line),
                             'Check this line for a missing or repeated value. Restore the domains after a failed branch.')
        for r, c, clue in [(0,0,1), (0,1,2), (0,2,3), (0,3,4), (1,0,3), (2,1,4)]:
            if rows[r][c] != clue:
                mismatch(f'Clue at row {r+1}, column {c+1}', clue, rows[r][c], 'Keep fixed cells out of the choices made during search.')
        assert len(g['calls']) == 2 and min(g['calls']) > 0, 'Record both recursive call counts'
        return 'Latin square, clues and call counts'
    if task == 'D25.3':
        checks = g['checks']
        assert isinstance(checks,dict) and checks, 'Provide a nonempty dictionary of named smoke checks'
        for name, outcome in checks.items():
            if not isinstance(name,str) or not name.strip():
                mismatch('Smoke check name', 'nonempty text', repr(name), 'Name each check for the behavior it verifies.')
            if outcome is not True:
                mismatch(f'Smoke check · {name}', 'True (boolean)', repr(outcome), 'Inspect the condition, then save its boolean result. Convert NumPy scalar results with bool().')
        return f'{len(checks)} self-reported checks'
    raise ValueError('Missing task validator')
