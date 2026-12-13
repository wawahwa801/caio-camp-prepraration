"""Optional online preparation. Keep official test data out of practice."""
import gzip
import hashlib
from pathlib import Path
from urllib.request import urlopen

root = Path.home() / 'Library/Application Support/CAIO/fashion-v1'
root.mkdir(parents=True, exist_ok=True)
for name, digest, size in [
    ('train-images-idx3-ubyte', '8d4fb7e6c68d591d4c3dfef9ec88bf0d', 47040016),
    ('train-labels-idx1-ubyte', '25c81989df183df01b3e8a0aad5dffbe', 60008),
]:
    url = 'https://raw.githubusercontent.com/zalandoresearch/fashion-mnist/master/data/fashion/' + name + '.gz'
    with urlopen(url, timeout=90) as response:
        compressed = response.read()
    if hashlib.md5(compressed).hexdigest() != digest:
        raise ValueError('Checksum mismatch for ' + name)
    data = gzip.decompress(compressed)
    if len(data) != size:
        raise ValueError('Invalid size for ' + name)
    path = root / name
    path.with_suffix('.tmp').write_bytes(data)
    path.with_suffix('.tmp').replace(path)
    print(name, len(compressed), hashlib.sha256(data).hexdigest())
