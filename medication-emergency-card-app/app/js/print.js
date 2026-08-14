import { esc, joinNonEmpty } from './utils.js';
import { fmtUpdatedAt } from './dates.js';

export function renderPrintCard(data, now) {
  const p = data.profile;
  const meta = joinNonEmpty([
    p.dob ? `${esc(p.dob)}` : null,
    p.idNumber ? `${esc(p.idLabel || 'ID')} ${esc(p.idNumber)}` : null,
    p.bloodType || null,
  ]);
  const allergies = p.allergies.length ? esc(p.allergies.join(' · ')) : 'None recorded';
  const conditions = p.conditions.length ? esc(p.conditions.join(' · ')) : 'None recorded';
  const meds = data.meds.length
    ? data.meds.map((m) => `
        <div class="p-med-row">
          <div>
            <div class="p-med-name">${esc(m.name)}</div>
            <div class="p-med-sub">${esc(joinNonEmpty([m.purpose, m.schedule]))}</div>
          </div>
          <div class="p-med-dose">${esc(m.strength)}</div>
        </div>
      `).join('')
    : '<div class="p-med-row"><div class="p-med-sub">No medications listed</div></div>';

  const kin = joinNonEmpty([p.kinName, p.kinRelation ? `(${p.kinRelation})` : null]);

  return `
    <div class="p-head">
      <div class="p-eyebrow">Emergency medication card</div>
      <div class="p-name">${p.name ? esc(p.name) : 'Name not set'}</div>
      <div class="p-meta">${meta || 'No personal details recorded'}</div>
    </div>
    <div class="p-allergies">
      <div class="p-eyebrow">Allergies</div>
      <div class="p-allergy-list">${allergies}</div>
    </div>
    <div class="p-conditions"><span class="lbl">Conditions</span> ${conditions}</div>
    <div class="p-meds">${meds}</div>
    ${(kin || p.kinPhone) ? `<div class="p-kin"><span class="lbl">Next of kin</span> ${esc(kin)} ${esc(p.kinPhone || '')}</div>` : ''}
    <div class="p-foot">Self-reported · not a clinical record · updated ${esc(fmtUpdatedAt(data.updatedAt, now))}</div>
  `;
}
