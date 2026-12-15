"""Small, portable project utilities. All file access occurs inside the worker."""
import hashlib
from importlib import metadata
import shutil
import sys
import io
import json
import os
from pathlib import Path
import re
import tempfile
import zipfile

CELL = '\n# %%\n'
MODULE = re.compile(r'[A-Za-z][A-Za-z0-9_]{0,47}\.py')


def atomic_write(path, data):
    # Never truncate the last complete file if the kernel is stopped mid-write.
    with tempfile.NamedTemporaryFile(dir='.', delete=False) as f:
        try:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        except BaseException:
            Path(f.name).unlink(missing_ok=True)
            raise
    os.replace(f.name, path)


def sync_files(files):
    index = Path('.caio-files.json')
    previous = json.loads(index.read_text()) if index.exists() else []
    for name in [*previous, *files]:
        if not MODULE.fullmatch(name) or name.lower() in ('main.py', 'caio_project.py', 'caio_data.py', 'run.py'):
            raise ValueError('Invalid module name')
    for name in previous:
        if name not in files:
            Path(name).unlink(missing_ok=True)
    for name, source in files.items():
        if name not in previous and Path(name).exists():
            raise FileExistsError(f'{name} already exists on disk. Choose a different name.')
    atomic_write(index, json.dumps(list(files)).encode())
    for name, source in files.items():
        atomic_write(name, source.encode())


def digest(data):
    return hashlib.sha256(data).hexdigest()


def checkpoints():
    index = Path('checkpoints.json')
    if not index.exists():
        return []
    return json.loads(index.read_text())['snapshots']


def save_checkpoint(epoch, model, optimizer, **extra):
    """Save after a complete epoch. Restore only trusted tensor and primitive state."""
    import torch
    if not isinstance(epoch, int) or epoch < 0:
        raise ValueError('Use a non-negative integer epoch')
    buffer = io.BytesIO()
    torch.save(dict(epoch=epoch, model=model.state_dict(), optimizer=optimizer.state_dict(),
                    rng=torch.get_rng_state(), extra=extra), buffer)
    data = buffer.getvalue()
    records = checkpoints()
    # Two committed generations and one free slot while the next write is pending.
    slot = next(i for i in range(3) if all(r['slot'] != i for r in records))
    atomic_write(f'checkpoint-{slot}.pt', data)
    # A previous recovery may have skipped a corrupt generation.
    previous = next((r for r in records if verified(r) is not None), None)
    record = dict(slot=slot, epoch=epoch, sha256=digest(data), bytes=len(data))
    atomic_write('checkpoints.json', json.dumps(dict(version=1, snapshots=[record, previous] if previous else [record])).encode())


def verified(record):
    slot = record['slot']
    if slot not in (0, 1, 2):
        return None
    try:
        data = Path(f'checkpoint-{slot}.pt').read_bytes()
    except OSError:
        return None
    return data if digest(data) == record['sha256'] else None


def resume_checkpoint(model, optimizer):
    import torch
    records = checkpoints()
    for record in records:
        data = verified(record)
        if data is None:
            continue
        state = torch.load(io.BytesIO(data), map_location='cpu', weights_only=True)
        model.load_state_dict(state['model'])
        optimizer.load_state_dict(state['optimizer'])
        torch.set_rng_state(state['rng'])
        print("Resumed epoch", state['epoch'])
        return dict(epoch=state['epoch'], extra=state['extra'])
    if records:
        raise OSError('No verified checkpoint remains. Check the local project directory.')
    return dict(epoch=0, extra={})


def inspect_setup(data):
    from labs import verify_fashion, adult_inputs
    packages = {'Python': sys.version.split()[0]}
    for name in ('numpy', 'pandas', 'scikit-learn', 'matplotlib', 'torch', 'torchvision'):
        try:
            packages[name] = metadata.version(name)
        except metadata.PackageNotFoundError:
            packages[name] = 'Missing'
    try:
        verify_fashion(data)
        fashion = 'Verified for quick and full runs'
    except FileNotFoundError:
        fashion = 'Training files missing. Use Fallback or run preparation.'
    except OSError:
        fashion = 'Could not verify training files. Use Fallback or repeat preparation.'
    try:
        epochs = [r['epoch'] for r in checkpoints() if verified(r) is not None]
    except (OSError, ValueError, KeyError, TypeError):
        epochs = []
    try:
        adult_inputs(data.parent)
        adult = 'Verified for Full'
    except OSError:
        adult = 'Unavailable. Run runner/prepare_adult.py or select Quick.'
    return dict(adult=adult, packages=packages, free=shutil.disk_usage('.').free, fashion=fashion, epochs=epochs)


def archive(project, request):
    """Export only explicit drafts and reproducibility assets, never private runtime files."""
    source, mode = request['source'], request['mode']
    files = {'main.py': source, **request['files']}
    files['caio_project.py'] = Path(__file__).read_text()
    files['caio_data.py'] = Path(__file__).with_name('labs.py').read_text()
    files['requirements.txt'] = Path(__file__).parents[1].joinpath('requirements.txt').read_text()
    setup = f'''from caio_project import save_checkpoint, resume_checkpoint
from caio_data import fashion, prepare
from pathlib import Path
def report(name, value, baseline, **params):
    print(name, value, "baseline", baseline, params)
def fashion_pool():
    return fashion(Path.home() / "Library/Application Support/CAIO/fashion-v1", "{mode}")
'''
    setup += f'prepare("{project}", "{mode}", Path.home() / "Library/Application Support/CAIO")\n'
    files['run.py'] = setup + 'exec(compile(Path("main.py").read_text(), "main.py", "exec"))\n'
    files['notebook.ipynb'] = json.dumps(dict(nbformat=4, nbformat_minor=4, metadata={}, cells=[
        dict(cell_type='code', source=cell, outputs=[], execution_count=None, metadata={})
        for cell in [setup, *source.split(CELL)]
    ]))
    files['README.txt'] = (f'{project} / {mode} / Python 3.14.3\n'
        'Install requirements.txt and run python run.py or open notebook.ipynb.\n'
        'Adult full uses the CAIO adult-v1 inputs (UCI, Becker and Kohavi, doi:10.24432/C5XW20).\n'
        'FashionMNIST quick and full use the local CAIO training cache.\n'
        'Checkpoints, personal history and run outputs stay outside this archive.\n')
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, 'w', zipfile.ZIP_DEFLATED) as z:
        for name, content in files.items():
            z.writestr(name, content)
    return buffer.getvalue()
