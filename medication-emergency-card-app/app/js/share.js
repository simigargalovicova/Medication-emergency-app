function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
  const bin = atob(b64 + pad);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function buildShareSnapshot(data) {
  const p = data.profile;
  return {
    n: p.name, dob: p.dob, il: p.idLabel, id: p.idNumber, bl: p.bloodType,
    al: p.allergies, co: p.conditions,
    m: data.meds.map((m) => ({ n: m.name, s: m.strength, f: m.form, p: m.purpose, sc: m.schedule, pr: m.prescriber, ph: m.pharmacy })),
    kn: p.kinName, kr: p.kinRelation, kp: p.kinPhone,
    gn: p.gpName, gp: p.gpPractice, gph: p.gpPhone,
    u: data.updatedAt,
  };
}

export function encodeShareUrl(data) {
  const payload = toBase64Url(JSON.stringify(buildShareSnapshot(data)));
  const url = new URL(window.location.href);
  url.hash = `#/shared/${payload}`;
  return url.toString();
}

export function decodeShareHash(hash) {
  const m = /^#\/shared\/(.+)$/.exec(hash);
  if (!m) return null;
  try {
    return JSON.parse(fromBase64Url(m[1]));
  } catch {
    return null;
  }
}
