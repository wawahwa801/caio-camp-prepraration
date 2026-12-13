import base64
import contextlib
import io
import json
import os
from pathlib import Path
import sys
import traceback

sys.path.insert(0, str(Path(__file__).parent))
from labs import check, fashion, table

project, data = sys.argv[1:]
root = Path.cwd()
channel = os.fdopen(3, 'w')
sys.path.append(str(root))


class Console(io.StringIO):
    def write(self, value):
        super().write(value[:max(0, 32000 - self.tell())])
        return len(value)


def execute(request, scope):
    os.chdir(root)
    output = Console()
    result = {'status': 'ok'}
    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
        try:
            if project.startswith('D06'):
                ids = table()
            else:
                ids = []
            if request['action'] != 'cell':
                Path('main.py').write_text(request['source'])
                if project == 'D06.4':
                    Path('submission.csv').unlink(missing_ok=True)
            def report(name, value, baseline, **parameters):
                import math
                if not all(map(math.isfinite, (value, baseline))):
                    raise ValueError('Metrics must be finite')
                if not all(isinstance(v, (str, int, float)) for v in parameters.values()):
                    raise ValueError('Use strings or numbers for parameters')
                result['metric'] = dict(name=str(name), value=float(value), baseline=float(baseline), direction='max')
                result['parameters'] = parameters
            scope['report'] = report
            scope['fashion_pool'] = lambda: fashion(Path(data), request['mode'])
            checkpoint = Path('model.pt')
            before = checkpoint.stat().st_mtime_ns if checkpoint.exists() else None
            exec(compile(request['source'], 'main.py', 'exec'), scope)
            if request['action'] == 'test':
                if project == 'D05.3':
                    assert checkpoint.exists() and checkpoint.stat().st_mtime_ns != before, 'Save a fresh model.pt'
                if project == 'D06.4':
                    assert Path('submission.csv').is_file(), 'Write submission.csv'
                result['check'] = check(project, scope, ids)
            if project == 'D06.4' and Path('submission.csv').is_file():
                result['csv'] = Path('submission.csv').read_bytes()[:32000].decode()
            if 'matplotlib.pyplot' in sys.modules:
                import matplotlib.pyplot as plt
                if plt.get_fignums():
                    image = io.BytesIO()
                    plt.savefig(image, format='png', dpi=90)
                    plt.close('all')
                    if image.tell() < 500000:
                        result['plot'] = base64.b64encode(image.getvalue()).decode()
        except (ImportError, OSError, MemoryError) as exc:
            result.update(status='runner-error', message=str(exc))
        except Exception:
            result['status'] = 'failed'
            traceback.print_exc()
    result['output'] = output.getvalue()
    return result


scope = {'__name__': '__main__', '__file__': str(root / 'main.py')}
for line in sys.stdin:
    print(json.dumps(execute(json.loads(line), scope)), file=channel, flush=True)
