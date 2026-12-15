"""Prepare UCI Adult (Becker & Kohavi, 1996, CC BY 4.0, doi:10.24432/C5XW20)."""
import csv
import hashlib
import io
from pathlib import Path
import sys
from urllib.request import urlopen
from zipfile import ZipFile

URL = 'https://archive.ics.uci.edu/static/public/2/adult.zip'
DIGEST = '7537312dd56c2b98035880805ce99e68183a30ee468aa5329d6df0fbb3cc21bb'
FEATURES = ['age', 'sector', 'fnlwgt', 'education', 'education_num', 'marital_status',
            'occupation', 'relationship', 'race', 'sex', 'capital_gain', 'capital_loss',
            'hours_per_week', 'native_country']


def prepare(blob, root):
    if hashlib.sha256(blob).hexdigest() != DIGEST:
        raise ValueError('Adult archive checksum mismatch')
    outputs = {}
    with ZipFile(io.BytesIO(blob)) as archive:
        for split, count in [('train', 32561), ('test', 16281)]:
            training = split == 'train'
            lines = archive.read('adult.data' if training else 'adult.test').decode('ascii').splitlines()
            dest = io.StringIO()
            writer = csv.writer(dest, lineterminator='\n')
            writer.writerow(['ID', *FEATURES] + (['target'] if training else []))
            labels = []
            for row in csv.reader(lines, skipinitialspace=True):
                if not row or row[0].startswith('|'):
                    continue
                label = row[-1].rstrip('.')
                if len(row) != 15 or label not in ('>50K', '<=50K'):
                    raise ValueError('Invalid Adult record')
                labels.append(str(int(label == '>50K')))
                writer.writerow([len(labels)-1, *('' if x == '?' else x for x in row[:-1])]
                                + (labels[-1:] if training else []))
            if len(labels) != count:
                raise ValueError('Unexpected split size')
            outputs['inputs/'+split+'.csv'] = dest.getvalue().encode()
            if not training:
                outputs['labels.bin'] = ''.join(labels).encode()
    for name, data in outputs.items():
        path = root / name
        path.parent.mkdir(exist_ok=True, parents=True)
        tmp = path.with_suffix('.tmp')
        tmp.write_bytes(data)
        tmp.replace(path)
        print(name, len(data), hashlib.sha256(data).hexdigest())


if __name__ == '__main__':
    if len(sys.argv) > 1:
        blob = Path(sys.argv[1]).read_bytes()
    else:
        with urlopen(URL, timeout=60) as response:
            blob = response.read(1000000)
    prepare(blob, Path.home() / 'Library/Application Support/CAIO/adult-v1')
