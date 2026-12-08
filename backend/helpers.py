"""
Shared utility helpers: task serialization, error handling, file validation, CSV sanitization.
"""
import json
import os
from collections import Counter
from datetime import timedelta
from flask import jsonify


# ==================== DEBUG FLAG ====================

DEBUG = os.getenv('DEBUG', 'false').lower() == 'true'


# ==================== TASK CATEGORIES ====================
# tasks.categories is stored as comma-separated ids ("work,insurance"); SQL filters use FIND_IN_SET on it.
# Old CSV imports stored a JSON list ('["work", "insurance"]'), so reading accepts both.

def parse_categories(value):
    """Turn a stored or imported categories value (list, comma text or JSON list text) into a list of ids."""
    if not value:
        return []
    parsed = value
    for _ in range(2):  # unwrap '["a"]' and a double-encoded '"[\\"a\\"]"'
        if isinstance(parsed, str) and parsed.strip()[:1] in ('[', '"'):
            try:
                parsed = json.loads(parsed)
            except ValueError:
                break
        else:
            break
    items = parsed if isinstance(parsed, list) else str(parsed).split(',')
    return [str(c).strip() for c in items if str(c).strip()]


def format_categories(categories):
    """The stored form of a list of category ids."""
    return ','.join(parse_categories(categories) if not isinstance(categories, list) else
                    [str(c).strip() for c in categories if str(c).strip()])


# ==================== FILE UPLOAD HELPERS ====================

ALLOWED_EXTENSIONS = {'csv', 'xlsx', 'xls'}
ALLOWED_TASK_ATTACHMENT_EXTENSIONS = {
    'png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'heic',
    'pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'csv', 'zip'
}


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def allowed_task_attachment(filename):
    """Allow images and common document types for task attachments."""
    if not filename or '.' not in filename:
        return False
    return filename.rsplit('.', 1)[1].lower() in ALLOWED_TASK_ATTACHMENT_EXTENSIONS


# ==================== CSV SANITIZATION ====================

def sanitize_csv_field(value):
    """
    Sanitize a field for CSV export to prevent formula injection.
    Prepends a single quote to values starting with dangerous characters.
    """
    if isinstance(value, str):
        if value and value[0] in ('=', '+', '-', '@', '\t', '\r', '\n'):
            value = "'" + value
        return value.replace('"', '""')
    return value


# ==================== TRANSACTION IMPORT DEDUP ====================

def select_non_duplicate_indices(incoming_keys, existing_counts):
    """
    Occurrence-multiplicity dedup for transaction import.

    Given the per-row dedup keys of an incoming batch (in order) and a mapping of
    how many times each key already exists in the target tab, return
    ``(kept_indices, skipped_count)``.

    A row is skipped only while its running occurrence index is still below the
    key's existing multiplicity. This keeps re-importing the same statement
    idempotent while preserving genuinely-distinct rows that share the same
    date+amount+description (which a presence-only set would silently collapse —
    the cause of rows going missing on export→import round-trips).
    """
    seen = Counter()
    kept = []
    skipped = 0
    for idx, key in enumerate(incoming_keys):
        if seen[key] < existing_counts.get(key, 0):
            seen[key] += 1
            skipped += 1
            continue
        seen[key] += 1
        kept.append(idx)
    return kept, skipped


# ==================== ERROR HANDLING ====================

def handle_error(e: Exception, default_message: str = "Internal server error", status_code: int = 500):
    """
    Return a safe error response. Never exposes internal exception details to clients.
    """
    import logging
    logging.getLogger(__name__).error('%s: %s', default_message, e, exc_info=True)
    return jsonify({'error': default_message}), status_code


# ==================== TASK SERIALIZATION ====================

def serialize_task(task: dict) -> dict:
    """
    Convert a task database record to a JSON-serializable dict.
    Modifies in-place and returns the dict for convenience.
    """
    if task.get('task_date') is not None:
        task['task_date'] = task['task_date'].isoformat()
    if task.get('task_time') is not None:
        task['task_time'] = str(task['task_time'])
    if task.get('created_at') is not None:
        task['created_at'] = task['created_at'].isoformat()
    if task.get('updated_at') is not None:
        task['updated_at'] = task['updated_at'].isoformat()
    duration = task.get('duration')
    if duration is not None:
        if isinstance(duration, timedelta):
            # Normalize DB TIME/timedelta values to hours for API consumers.
            task['duration'] = duration.total_seconds() / 3600.0
        elif isinstance(duration, str) and ':' in duration:
            try:
                parts = duration.split(':')
                if len(parts) == 3:
                    hours = int(parts[0])
                    minutes = int(parts[1])
                    seconds = float(parts[2])
                    task['duration'] = hours + (minutes / 60.0) + (seconds / 3600.0)
                else:
                    task['duration'] = float(duration)
            except (TypeError, ValueError):
                task['duration'] = 0.0
        else:
            try:
                task['duration'] = float(duration)
            except (TypeError, ValueError):
                task['duration'] = 0.0

    tags_value = task.get('tags')
    task['tags'] = [t.strip() for t in tags_value.split(',') if t.strip()] if tags_value else []

    task['categories'] = parse_categories(task.get('categories')) or [task.get('category', 'other')]

    return task
