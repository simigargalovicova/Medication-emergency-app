import { renderCard } from './card.js';

function toCardData(snap) {
  return {
    profile: {
      name: snap.n || '', dob: snap.dob || '', idLabel: snap.il || 'ID', idNumber: snap.id || '', bloodType: snap.bl || '',
      allergies: snap.al || [], conditions: snap.co || [],
      kinName: snap.kn || '', kinRelation: snap.kr || '', kinPhone: snap.kp || '',
      gpName: snap.gn || '', gpPractice: snap.gp || '', gpPhone: snap.gph || '',
    },
    meds: (snap.m || []).map((x, i) => ({
      id: `s${i}`, name: x.n, strength: x.s, form: x.f, purpose: x.p, schedule: x.sc, prescriber: x.pr, pharmacy: x.ph,
    })),
    updatedAt: snap.u || null,
  };
}

export function renderShared(snapshot, now) {
  if (!snapshot) {
    return `
      <div class="shared-wrap">
        <div class="shared-banner">This link doesn't contain a readable emergency card.</div>
        <div class="shared-cta"><a class="btn-primary" href="#/">Open the app</a></div>
      </div>
    `;
  }
  const data = toCardData(snapshot);
  return `
    <div class="shared-wrap">
      <div class="shared-banner"><strong>Shared emergency card</strong> — read-only, sent by the person named below.</div>
      ${renderCard(data, now, { readOnly: true })}
      <div class="shared-cta"><a class="btn-primary" href="#/">Set up your own card</a></div>
    </div>
  `;
}
