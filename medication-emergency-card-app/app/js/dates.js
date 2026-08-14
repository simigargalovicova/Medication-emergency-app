const DAY_MS = 24 * 60 * 60 * 1000;

export function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function isSameDay(isoStr, ref) {
  if (!isoStr) return false;
  return dateKey(new Date(isoStr)) === dateKey(ref);
}

export function isYesterday(isoStr, ref) {
  if (!isoStr) return false;
  const y = new Date(ref);
  y.setDate(y.getDate() - 1);
  return dateKey(new Date(isoStr)) === dateKey(y);
}

export function addDays(d, n) {
  const out = new Date(d);
  out.setDate(out.getDate() + n);
  return out;
}

export function daysBetween(a, b) {
  return Math.round((dateOnly(b) - dateOnly(a)) / DAY_MS);
}

function dateOnly(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export function fmtShortDate(d) {
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function fmtWeekdayDate(d) {
  return d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
}

export function fmtWeekdayShort(d) {
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

export function fmtTime(d) {
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function fmtConfirmed(isoStr, ref) {
  if (!isoStr) return 'not yet confirmed';
  const d = new Date(isoStr);
  if (isSameDay(isoStr, ref)) return `today ${fmtTime(d)}`;
  if (isYesterday(isoStr, ref)) return `yesterday ${fmtTime(d)}`;
  return `${fmtShortDate(d)} ${fmtTime(d)}`;
}

export function fmtUpdatedAt(isoStr, ref) {
  if (!isoStr) return 'never';
  return fmtConfirmed(isoStr, ref);
}
