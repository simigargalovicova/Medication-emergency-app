import { icon } from '../icons.js';
import { esc, joinNonEmpty } from '../utils.js';
import { fmtUpdatedAt } from '../dates.js';

export function renderCard(data, now, { readOnly = false, showBackToLock = false } = {}) {
  const p = data.profile;
  const meta = joinNonEmpty([
    p.dob ? `Born ${esc(p.dob)}` : null,
    p.idNumber ? `${esc(p.idLabel || 'ID')} ${esc(p.idNumber)}` : null,
    p.bloodType ? `Blood ${esc(p.bloodType)}` : null,
  ]);

  const allergyHtml = p.allergies.length
    ? esc(p.allergies.join(' · ')).replace(/ · /g, '<br />')
    : '<span class="none">None recorded</span>';

  const conditionsHtml = p.conditions.length
    ? esc(p.conditions.join(' · '))
    : '<span class="none">None recorded</span>';

  const medsHtml = data.meds.length
    ? data.meds.map((m) => `
        <div class="ecard-med-row">
          <div class="ecard-med-row-head">
            <div class="ecard-med-name">${esc(m.name)}</div>
            <div class="ecard-med-dose">${esc(m.strength)}</div>
          </div>
          <div class="ecard-med-sub">for ${esc(m.purpose || 'not stated')} · ${esc(m.schedule || 'not stated')}</div>
          <div class="ecard-med-rx">${esc(joinNonEmpty([m.prescriber, m.pharmacy]))}</div>
        </div>
      `).join('')
    : `<div class="ecard-med-row"><div class="ecard-med-sub">No medications listed</div></div>`;

  const kinName = joinNonEmpty([p.kinName, p.kinRelation ? `— ${p.kinRelation}` : null], ' ');
  const kinBlock = (p.kinName || p.kinPhone) ? `
      <div class="ecard-kin-name">${esc(kinName)}</div>
      <div class="ecard-kin-phone"><a href="tel:${esc((p.kinPhone || '').replace(/\s+/g, ''))}">${esc(p.kinPhone || 'not stated')}</a></div>
    ` : `<div class="ecard-kin-name">Not set</div>`;

  const gpLine = joinNonEmpty([p.gpName, p.gpPractice, p.gpPhone]);

  return `
    <div class="card-screen">
      <div class="ecard">
        <div class="ecard-head">
          <div class="ecard-head-row">
            <div class="ecard-eyebrow">${icon('firstAidFill', { size: '19px' })}Emergency medication card</div>
            ${readOnly ? '<div class="readonly-badge">Read only</div>' : ''}
          </div>
          <div class="ecard-name">${p.name ? esc(p.name) : 'Name not set'}</div>
          <div class="ecard-meta">${meta || 'No personal details yet'}</div>
        </div>

        <div class="ecard-allergies">
          <div class="ecard-section-label">Allergies</div>
          <div class="ecard-allergy-list">${allergyHtml}</div>
          <div class="ecard-section-label muted" style="margin-top:12px">Conditions</div>
          <div class="ecard-conditions">${conditionsHtml}</div>
        </div>

        <div class="ecard-meds">
          <div class="ecard-meds-head">
            <div class="ecard-section-label">Current medications</div>
            <div class="ecard-meds-count">${data.meds.length} active</div>
          </div>
          <div style="margin-top:8px">${medsHtml}</div>
        </div>

        <div class="ecard-kin">
          <div class="ecard-section-label">If they can't speak</div>
          ${kinBlock}
          ${gpLine ? `<div class="ecard-gp">GP: ${esc(gpLine)}</div>` : ''}
        </div>

        ${readOnly ? '' : `
          <div class="ecard-actions">
            <button type="button" class="btn-share" data-action="share-card">${icon('shareNetwork', { size: '16px' })}Share</button>
            <button type="button" class="btn-print" data-action="print-card">${icon('printer', { size: '16px' })}Print</button>
          </div>
        `}

        <div class="ecard-disclaimer">
          <div class="ecard-disclaimer-inner">Self-reported by the person named above and not verified by a clinician. Stock counts last updated ${esc(fmtUpdatedAt(data.updatedAt, now))}. Confirm against dispensing records where possible.</div>
        </div>
      </div>
      ${readOnly ? '' : `<button type="button" class="card-edit-link" data-action="edit-profile">Edit card details</button>`}
      ${showBackToLock ? `<button type="button" class="card-edit-link" data-action="go-lock">Back to lock screen</button>` : ''}
    </div>
  `;
}
