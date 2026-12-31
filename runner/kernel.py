import base64
import contextlib
import io
import json
import math
import os
from pathlib import Path
import sys
import traceback

sys.path.insert(0, str(Path(__file__).parent))
from replay import Replay
from check_feedback import explain, mismatch
from labs import check, fashion, prepare
from extended import check_task, submission, score
from project import CELL, archive, atomic_write, inspect_setup, resume_checkpoint, save_checkpoint, sync_files

group, data = sys.argv[1:]
root = Path.cwd()
channel = os.fdopen(3, 'w')
sys.path.append(str(root))


class Console(io.StringIO):
    def write(self, value):
        super().write(value[:max(0, 32000 - self.tell())])
        return len(value)


def capture_plot(output, budget):
    if 'matplotlib.pyplot' not in sys.modules:
        return 0
    import matplotlib.pyplot as plt
    if not plt.get_fignums():
        return 0
    image = io.BytesIO()
    plt.savefig(image, format='png', dpi=90)
    plt.close('all')
    if image.tell() > budget:
        output['output'] += '\nFigure exceeds the preview limit.'
        return 0
    output['plot'] = base64.b64encode(image.getvalue()).decode()
    return image.tell()


def evaluate(request, scope, result, output):
    project = request["project"]
    def report(name, value, baseline, *, direction='max', seed=42, split=None, **parameters):
        if not all(map(math.isfinite, (value, baseline))) or direction not in ('min', 'max'):
            raise ValueError('Use finite metrics and direction min or max')
        if not isinstance(seed, int) or (split is not None and not isinstance(split, str)):
            raise ValueError('Use an integer seed and a text split')
        if not all(isinstance(v, str) or (type(v) in (int, float) and math.isfinite(v))
                   for v in parameters.values()):
            raise ValueError('Use strings or finite numbers for parameters')
        if replay:
            replay.metric(name, value)
        result.update(metric=dict(name=str(name), value=float(value), baseline=float(baseline),
                                  direction=direction), parameters=parameters, seed=seed, split=split)

    scope.update(report=report, fashion_pool=lambda: fashion(Path(data), request['mode']),
                 save_checkpoint=save_checkpoint, resume_checkpoint=resume_checkpoint)
    checkpoint = Path('model.joblib' if project == 'D19.3' else 'model.pt')
    csv_path = Path('submission.csv')
    capture_csv = bool(ids) or project == 'mixed-practice'
    previous_csv = csv_path.stat().st_mtime_ns if capture_csv and csv_path.is_file() else None
    def checkpoint_version():
        if checkpoint.is_file():
            info = checkpoint.stat()
            return info.st_ino, info.st_size, info.st_mtime_ns

    before = checkpoint_version()
    replay = Replay(request['line']) if 'line' in request else None
    result['_program'] = True
    if not request['notebook']:
        program = compile(request['source'], 'main.py', 'exec')
        if replay:
            sys.settrace(replay.trace)
        try:
            exec(program, scope)
        finally:
            if replay:
                result['replay'] = replay.finish(scope)
                result.pop('_program', None)
        if replay:
            return
    else:
        cells = request['source'].split(CELL)
        if len(cells) > 64:
            raise ValueError('A notebook supports up to 64 cells')
        result['cells'] = []
        budget = 450000
        for i, code in enumerate(cells):
            start = output.tell()
            try:
                exec(compile(code, f'<cell {i + 1}>', 'exec'), scope)
            finally:
                cell = dict(output=output.getvalue()[start:])
                result['cells'].append(cell)
                budget -= capture_plot(cell, budget)

    result.pop('_program', None)
    if request['action'] == 'test':
        result['_checking'] = True
        if project in ('D05.3', 'D17.3'):
            assert checkpoint.is_file() and checkpoint_version() != before, 'Save a fresh model.pt'
        if project == 'D19.3':
            current = checkpoint_version()
            if not current or current == before:
                mismatch('Model checkpoint', 'model.joblib written by this test',
                         'Earlier checkpoint' if current else 'No file',
                         'Save the selected estimator with joblib.dump in this program and run Test again.')
        if project == 'D06.4':
            if not csv_path.is_file():
                mismatch('Submission file', 'submission.csv', 'No file', 'Write submission.csv from the tested program before it finishes.')
        if project.startswith(('D05','D06')):
            result['check'] = check(project, scope, ids)
        else:
            result['check'] = check_task(project, scope, result)
        if ids and project != 'D06.4' and (project in ('D12.5','D23.2') or Path('submission.csv').exists()):
            if not csv_path.is_file():
                mismatch('Submission file', 'submission.csv', 'No file', 'Write submission.csv from the tested program before it finishes.')
            submitted = submission(project, Path('submission.csv').read_text(), ids)
            result['check'] += f' · {len(submitted)} ordered predictions verified'
    if capture_csv and csv_path.is_file() and csv_path.stat().st_mtime_ns != previous_csv:
        if csv_path.stat().st_size > (256000 if group == 'D12' and request['mode'] == 'full' else 32000):
            raise ValueError('Submission exceeds the size limit for this dataset')
        result['csv'] = csv_path.read_text()
        sample = Path('sample_submission.csv')
        if ids and sample.is_file() and sample.stat().st_size <= 256000:
            result['matchesSample'] = result['csv'] == sample.read_text()


def execute(request, scope):
    global ids
    project = request["project"]
    os.chdir(root)
    output = Console()
    result = {'status': 'ok'}
    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
        try:
            if request['action'] == 'inspect':
                return dict(status='ok', setup=inspect_setup(Path(data)))
            if request['action'] == 'export':
                return dict(status='ok', archive=base64.b64encode(archive(project, request)).decode())
            if ids is None:
                sync_files(request['files'])
                if project == 'images':
                    from variants import strips
                    ids = strips(request.get('edition', 0))
                elif project in ('delivery','warmup','trip-paper'):
                    from delivery import trips
                    ids = trips(project, request.get('edition', 0))
                else:
                    ids = [] if group.startswith('example-') else prepare(project, request['mode'], Path(data).parent)
            if request['action'] == 'score':
                predictions = submission(project, request['source'], ids)
                if group == 'D12' and request['mode'] == 'full':
                    return dict(status='ok', adult_predictions=''.join(predictions))
                return dict(status='ok', holdout=score(project, predictions, ids))
            if request['action'] != 'cell':
                atomic_write('main.py', request['source'].encode())
                if ids:
                    Path('submission.csv').unlink(missing_ok=True)
            evaluate(request, scope, result, output)
            if project == 'images' and 'csv' in result:
                import numpy as np
                path = Path('centroids.npy')
                if not path.exists() or path.stat().st_size > 4096:
                    raise ValueError('Save centroids.npy before exporting.')
                centers = np.load(path, allow_pickle=False)
                if centers.shape != (2,64) or not np.isfinite(centers).all():
                    raise ValueError('Expected two finite 64-pixel class centroids.')
                import csv
                submitted = list(csv.reader(result['csv'].splitlines()))[1:]
                test = np.loadtxt('test.csv', delimiter=',', skiprows=1, usecols=range(1,65))
                predicted = ((test[:,None,:]-centers)**2).sum(2).argmin(axis=1)
                if [row[1:] for row in submitted] != [[str(y)] for y in predicted]:
                    raise ValueError('Checkpoint predictions do not reproduce the submitted labels.')
                result['checkpoint'] = base64.b64encode(path.read_bytes()).decode()
            if 'line' not in request and not request['notebook']:
                capture_plot(result, 500000)
        except (ImportError, OSError, MemoryError) as exc:
            result.pop('csv', None)
            if request['action'] == 'test' and result.get('_program') and isinstance(exc, (FileNotFoundError, ModuleNotFoundError)):
                result.update(status='failed', diagnostic=explain(exc, False))
            else:
                result.update(status='runner-error', message=str(exc))
            traceback.print_exc()
        except Exception as exc:
            result.pop('csv', None)
            result['status'] = 'failed'
            if request['action'] == 'test':
                result['diagnostic'] = explain(exc, result.get('_checking', False))
            traceback.print_exc()
    result.pop('_program', None)
    result.pop('_checking', None)
    if result['status'] != 'ok':
        result.pop('check', None)
    result['output'] = output.getvalue()
    return result


ids = None
scope = {'__name__': '__main__', '__file__': str(root / 'main.py')}
for line in sys.stdin:
    print(json.dumps(execute(json.loads(line), scope)), file=channel, flush=True)
