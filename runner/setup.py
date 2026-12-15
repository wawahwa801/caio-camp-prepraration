"""Fixed setup operations, separate from learner code and the live notebook."""
import hashlib
import json
from pathlib import Path
import runpy
import sys

root = Path(__file__).resolve().parent
sys.path.insert(0, str(root))
from project import inspect_setup

cache = Path.home() / 'Library/Application Support/CAIO'
day = sys.argv.pop()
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


setup = inspect()
if day in ('D05', 'D17') and not setup['fashion'].startswith('Verified'):
    runpy.run_path(str(root / 'prepare.py'), run_name='__main__')
elif day == 'D12' and not setup['adult'].startswith('Verified'):
    runpy.run_path(str(root / 'prepare_adult.py'), run_name='__main__')
if day != 'inspect':
    setup = inspect()
print(json.dumps(setup))
