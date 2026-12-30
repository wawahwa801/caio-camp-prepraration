"""Small, ephemeral observations of a separate run of main.py."""
import csv
import itertools
import json
import sys
import types
from pathlib import Path


def brief(value):
    if isinstance(value, str):
        return value[:90]
    if isinstance(value, (int, float, bool, type(None))):
        return str(value)[:90]
    if isinstance(value, dict):
        pairs = itertools.islice(value.items(), 4)
        return f'dict({len(value)}) ' + ', '.join(f'{str(k)[:20]}: {str(v)[:20] if type(v) in (str,int,float,bool) else type(v).__name__}' for k,v in pairs)[:100]
    if isinstance(value, (list, tuple)):
        entries = itertools.islice(value, 4)
        return f'{type(value).__name__}({len(value)}) ' + str([str(x)[:24] if type(x) in (str, int, float, bool) else type(x).__name__ for x in entries])[:105]
    if type(value).__module__.split('.')[0] in ('numpy', 'pandas', 'torch') and hasattr(value, 'shape'):
        label = f'{type(value).__name__} {tuple(value.shape)} {getattr(value,"dtype","")}'[:80]
        if type(value).__module__.split('.')[0] in ('numpy','torch') and len(value.shape) <= 4:
            sample = value[(slice(0, 3),)*len(value.shape)]
            if hasattr(sample, 'detach'):
                sample = sample.detach()
            return label+' '+str(sample.tolist())[:65]
        return label
    return type(value).__name__[:60]


def observe(scope, count):
    values = {}
    for key, value in reversed(list(scope.items())):
        if not isinstance(key, str) or key.startswith('_') or callable(value) or isinstance(value, types.ModuleType):
            continue
        try:
            values[key[:60]] = brief(value)
        except Exception:
            continue
        if len(values) >= count:
            break
    return values


def table(name, df):
    import pandas as pd
    sample = df.iloc[:60, :12]
    columns = []
    for i in range(sample.shape[1]):
        series = df.iloc[:, i]
        col = dict(name=str(series.name)[:55], dtype=str(series.dtype), missing=int(series.isna().sum()))
        if pd.api.types.is_numeric_dtype(series) and not pd.api.types.is_complex_dtype(series):
            nums = series.dropna()
            if len(nums):
                col['summary'] = f'min {nums.min():.4g} · mean {nums.mean():.4g} · max {nums.max():.4g}'
        else:
            col['summary'] = ' · '.join(f'{str(k)[:22]} × {n}' for k, n in series.astype(str).value_counts().head(3).items())
        columns.append(col)
    rows = [[None if pd.api.types.is_scalar(x) and pd.isna(x) else str(x)[:55] for x in row]
            for row in sample.itertuples(index=False, name=None)]
    return dict(name=name, size=list(df.shape), columns=columns, rows=rows)


def inspect_csv():
    path, sample = Path('submission.csv'), Path('sample_submission.csv')
    if not path.is_file():
        return 'No submission.csv was written in this run.'
    if path.stat().st_size > 512000:
        return 'File exceeds the preview limit of 512 KB.'
    with path.open(newline='', encoding='utf-8-sig') as handle:
        rows = list(csv.reader(handle, strict=True))
    if not rows or not rows[0]:
        return 'Empty submission.'
    header, body = rows[0], rows[1:]
    if not body:
        return 'Only the header was written.'
    for i, row in enumerate(body, 1):
        if len(row) != len(header) or any(x.strip().lower() in ('', 'nan', 'null', 'none') for x in row):
            return f'Check data row {i} for missing values or a different column count.'
    notes = f'{len(body)} rows · {len(header)} columns · no empty cells.'
    if not sample.is_file():
        return notes+' No template available for an ID check.'
    with sample.open(newline='', encoding='utf-8-sig') as handle:
        expected = list(csv.reader(handle))
    if not expected or header != expected[0]:
        return 'Column names or order differ from sample_submission.csv.'
    if len(expected) != len(rows):
        return f'Expected {len(expected)-1} data rows, received {len(body)}.'
    key = next((i for i, x in enumerate(header) if x.lower() == 'id'), None)
    if key is None:
        return notes+' No ID column to compare.'
    seen = set()
    for i,row in enumerate(body,1):
        if row[key] in seen:
            return f'Duplicate ID at data row {i}.'
        seen.add(row[key])
        if row[key] != expected[i][key]:
            return f'ID order differs at data row {i}.'
    return notes+' IDs match in order.'+(' Predictions match the template exactly.' if rows == expected else '')


class Replay:
    def __init__(self, line):
        self.line = line
        self.events = 0
        self.data = dict(steps=[], metrics=[], frames=[], variables={}, layers=[])
        self.hook = None

    def metric(self, name, value):
        if len(self.data['metrics']) < 300:
            self.data['metrics'].append([str(name)[:40],float(value)])
        else:
            self.data['limited'] = True

    def layer(self, module, inputs, output):
        if len(self.data['layers']) >= 60 or any(module.children()):
            return
        try:
            self.data['layers'].append([type(module).__name__[:45],brief(inputs[0]),brief(output)])
        except Exception:
            pass

    def trace(self, frame, event, arg):
        if frame.f_code.co_filename != 'main.py':
            return None
        self.events += 1
        if self.events > 100000:
            self.data['limited'] = True
            sys.settrace(None)
            return None
        if self.hook is None and 'torch.nn.modules.module' in sys.modules:
            register = getattr(sys.modules['torch.nn.modules.module'],'register_module_forward_hook',None)
            if register:
                self.hook = register(self.layer)
        if event in ('line','return') and (not self.line or frame.f_lineno == self.line and event == 'line'):
            if len(self.data['steps']) >= 80:
                self.data['limited'] = True
                sys.settrace(None)
                return None
            self.data['steps'].append(dict(line=frame.f_lineno, event=event, values=observe(frame.f_locals,10)))
        return self.trace

    def finish(self, scope):
        sys.settrace(None)
        if self.hook:
            self.hook.remove()
        self.data['variables'] = observe(scope, 45)
        try:
            self.data['csv'] = inspect_csv()
        except Exception as error:
            self.data['csv'] = 'Cannot parse CSV: '+str(error)[:120]
        if 'pandas' in sys.modules:
            import pandas as pd
            for name, value in list(scope.items()):
                if isinstance(value, pd.DataFrame) and len(self.data['frames']) < 4:
                    try:
                        preview = table(name[:60], value)
                        if len(json.dumps(preview)) < 75000:
                            self.data['frames'].append(preview)
                    except Exception:
                        self.data['limited'] = True
        return self.data
