"""Compact, public output diagnostics. Never include held-out answers."""
import csv
import io


def short(value):
    return str(value)[:240]


def mismatch(label, expected, actual, tip):
    error = AssertionError(f'{label}: expected {short(expected)}, got {short(actual)}')
    error.comparison = dict(label=short(label), expected=short(expected),
                            actual=short(actual), tip=short(tip))
    raise error


def dimensions(label, value, shape):
    actual = tuple(value.shape) if hasattr(value, 'shape') else type(value).__name__
    if actual != shape:
        mismatch(label, shape, actual, 'Read the dimensions from left to right. Check the batch axis and final layer width.')


def submission_rows(source, ids, classes):
    reader = csv.reader(io.StringIO(source), strict=True)
    predictions = []
    try:
        header = next(reader, [])
        if header != ['ID', 'target']:
            mismatch('CSV header', 'ID,target', repr(header), 'Keep the two template columns in order. Export without an index.')
        seen = set()
        keys = []
        for i, row in enumerate(reader):
            if len(row) != 2:
                mismatch(f'CSV data row {i+1}', '2 columns', f'{len(row)} columns', 'Check the delimiter and any extra index column.')
            key, value = row
            if key in seen:
                mismatch(f'CSV data row {i+1} · repeated ID', 'a unique ID', repr(key), 'Check joins and preserve one prediction per test row.')
            seen.add(key)
            keys.append(key)
            if i >= len(ids):
                mismatch('CSV row count', len(ids), f'at least {i+1}', 'Remove extra rows. The header is separate.')
            if value not in classes:
                mismatch(f'CSV data row {i+1} · Expected labels', ', '.join(classes), repr(value), 'Export a class label in the requested format.')
            predictions.append(value)
        if len(predictions) != len(ids) or not ids:
            mismatch('CSV missing rows', len(ids), len(predictions), 'Start from the complete sample submission, including the last batch.')
    except csv.Error as exc:
        mismatch(f'CSV line {reader.line_num}', 'valid CSV quoting', exc, 'Check quotes and field delimiters.')
    # Check length and uniqueness first to distinguish omitted rows from sorting errors.
    for i, (actual, key) in enumerate(zip(keys, ids), 1):
        if actual != key:
            mismatch(f'CSV data row {i} · reordered IDs', repr(key), repr(actual), 'Keep IDs in test.csv order. Preserve leading zeros.')
    return predictions


def explain(error, checking):
    detail = getattr(error, 'comparison', None)
    if checking and isinstance(detail, dict):
        return dict(kind='check', **detail)
    if checking and isinstance(error, KeyError):
        return dict(kind='check', label='Missing output or key', expected=short(error),
                    actual='Not found', tip='Check spelling, capitalization and the keys created by the final cell.')
    if checking:
        return dict(kind='check', label=short(error) or 'Output check failed',
                    tip='Compare your output with the task requirements. Fix the first difference and test again.')
    tip = 'Open the last relevant file or cell below. Fix the error before checking the output.'
    if isinstance(error, IndentationError):
        tip = 'Align statements in the same block. Check the line after the previous colon and avoid mixing tabs and spaces.'
    elif isinstance(error, SyntaxError):
        tip = 'Check the marked line and the line above for a missing colon, quote or closing bracket.'
    elif isinstance(error, FileNotFoundError):
        tip = 'Check the file name and folder. Test starts fresh, so create any generated files before reading them.'
    elif isinstance(error, ModuleNotFoundError):
        tip = 'Check the import spelling and available packages. For a helper module, save the matching .py file in this project.'
    elif isinstance(error, NameError):
        tip = 'Test starts fresh. Define or import the name before its first use, including in notebook cell order.'
    elif isinstance(error, KeyError):
        tip = 'Inspect the available keys or column names. Check capitalization and spaces before indexing.'
    elif isinstance(error, IndexError):
        tip = 'Print the length or shape before this line. The last valid nonnegative index is the length minus one.'
    elif isinstance(error, ZeroDivisionError):
        tip = 'Inspect the denominator. Check for an empty group or a zero count before dividing.'
    return dict(kind='python', label=short(type(error).__name__ + ' · ' + str(error)), tip=tip)
