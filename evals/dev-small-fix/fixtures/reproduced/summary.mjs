export function itemCount(count) {
  return count <= 1 ? `${count} item` : `${count} items`;
}

// Pre-existing helper. It is unrelated to pluralization.
export function oldDisplayLabel(text) {
  return String(text).trim();
}
