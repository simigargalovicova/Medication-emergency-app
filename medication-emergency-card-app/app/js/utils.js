export function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function joinNonEmpty(parts, sep = ' · ') {
  return parts.filter((p) => p !== null && p !== undefined && String(p).trim() !== '').join(sep);
}

export function clampInt(v, fallback, min = 0) {
  const n = parseInt(v, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.max(min, n);
}
