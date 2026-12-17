"""Use only disposable caches. No network or real profile writes."""
from pathlib import Path
import sys
import shutil
from tempfile import TemporaryDirectory
from unittest.mock import patch
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parent))
import setup

with TemporaryDirectory() as folder:
    original = setup.data
    home = Path(folder)
    setup.cache = home / 'Library/Application Support/CAIO'
    setup.data = setup.cache / 'fashion-v1'
    setup.data.mkdir(parents=True)
    assert 'missing' in setup.inspect()['fashion']
    image = setup.data / 'train-images-idx3-ubyte'
    image.write_bytes(b'damaged')
    assert 'Could not verify' in setup.inspect()['fashion']
    with patch('shutil.disk_usage', return_value=SimpleNamespace(free=1)), patch('runpy.run_path') as download:
        for day in ['D05', 'D12', 'D17']:
            assert 'Free at least' in setup.prepare(day)['warning']
        download.assert_not_called()
    with patch('runpy.run_path', side_effect=PermissionError):
        assert 'write access' in setup.prepare('D12')['warning']
    with patch.object(Path, 'home', return_value=home), patch('urllib.request.urlopen') as get:
        get.return_value.__enter__.return_value.read.return_value = b'wrong digest'
        assert 'integrity' in setup.prepare('D05')['warning']
        assert image.read_bytes() == b'damaged'
        assert 'integrity' in setup.prepare('D12')['warning']
        if (original / image.name).exists():
            from labs import verify_fashion
            verify_fashion(original)
            shutil.copyfile(original / image.name, image)
            before = image.stat().st_mtime_ns
            assert 'integrity' in setup.prepare('D17')['warning']
            assert image.stat().st_mtime_ns == before
            shutil.copyfile(original / 'train-labels-idx1-ubyte', setup.data / 'train-labels-idx1-ubyte')
            verify_fashion(setup.data)
print('Offline cache, checksum, low space and permission checks passed')
