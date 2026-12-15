/**
 * Returns true when a value is non-empty and does not contain a "TODO" marker.
 */
export function isValidValue(value) {
  if (value === null || value === undefined) return false;

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return false;
    if (/\btodo\b/i.test(trimmed)) return false;
    return true;
  }

  if (Array.isArray(value)) {
    return value.some(isValidValue);
  }

  return Boolean(value);
}

/**
 * Filters out empty or "TODO" items from an array.
 */
export function filterValidItems(items) {
  if (!Array.isArray(items)) return [];
  return items.filter(isValidValue);
}