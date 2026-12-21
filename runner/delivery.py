"""Synthetic teaching rows. No real trips or personal data."""
from pathlib import Path
from random import Random


def trips(project='delivery', edition=0):
    rng = Random({'warmup': 12, 'trip-paper': 123}.get(project, 23) + edition)
    practice = project == 'delivery'
    fields = 'ID,day,km,district'
    rows = [fields + (',signed_after_minutes' if practice else '') + ',minutes']
    for day in range(1, 61):
        km = rng.randint(1, 12)
        district = rng.choice(['hill', 'flat'])
        minutes = round(12 + 2.2 * km + 4 * (district == 'hill') + rng.uniform(-3, 3), 1)
        distance = '' if day % 13 == 0 else km
        after = f',{minutes + 1}' if practice else ''
        rows.append(f'R{day},{day},{distance},{district}{after},{minutes}')
    test = [fields]
    template = ['ID,minutes']
    distances = {'warmup': [1, 4, 10, 8, '', 6, 9, 2],
                 'trip-paper': [9, 7, 2, 11, '', 5, 6, 4]}
    for i, km in enumerate(distances.get(project, [4, 8, 7, 12, '', 10, 3, 11]), 1):
        if edition:
            # Keep one missing distance, a new district and eight chronological IDs.
            offset = 3 if project == 'warmup' else 9
            km = '' if i == 5 else 1 + (offset + i * 7 + edition * (i + 2)) % 12
        district = 'port' if i == 4 else ('hill' if i % 2 == 0 else 'flat')
        test.append(f'T{i},{60+i},{km},{district}')
        template.append(f'T{i},')
    for name, lines in [('train', rows), ('test', test), ('sample_submission', template)]:
        Path(name + '.csv').write_text('\n'.join(lines) + '\n')
    return [f'T{i}' for i in range(1, 9)]
