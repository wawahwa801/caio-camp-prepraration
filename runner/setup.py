"""Fixed setup operations, separate from learner code and the live notebook."""
import hashlib
import json
from pathlib import Path
import runpy
import sys
import shutil

root = Path(__file__).resolve().parent
sys.path.insert(0, str(root))
from project import inspect_setup

cache = Path.home() / 'Library/Application Support/CAIO'
data = cache / 'fashion-v1'


def inspect():
    setup = inspect_setup(data)
    try:
        labels = (cache / 'adult-v1/labels.bin').read_bytes()
        if hashlib.sha256(labels).hexdigest() != '2e8b88c5934ae982a28c75d85bad395e5e81c160d780aa0c22f8a94df23ff07a':
            raise ValueError()
    except (OSError, ValueError):
        setup['adult'] = 'Full unavailable. Use synthetic Quick or prepare D12.'
    return setup


def prepare(target):
    setup = inspect()
    if target in ('D05', 'D17') and not setup['fashion'].startswith('Verified'):
        script, minimum = 'prepare.py', 48
    elif target == 'D12' and not setup['adult'].startswith('Verified'):
        script, minimum = 'prepare_adult.py', 6
    else:
        return setup
    try:
        cache.mkdir(parents=True, exist_ok=True)
        if shutil.disk_usage(cache).free < minimum * 2**20:
            setup['warning'] = f'Free at least {minimum} MiB on the data drive before preparing this dataset.'
            return setup
        runpy.run_path(str(root / script), run_name='__main__')
        return inspect()
    except PermissionError:
        warning = 'Check write access to the CAIO data folder and retry.'
    except (OSError, ValueError, EOFError):
        warning = 'Preparation failed. Check the connection, file integrity and free space, then retry.'
    setup = inspect()
    setup['warning'] = warning
    return setup


if __name__ == '__main__':
    print(json.dumps(prepare(sys.argv.pop())))
