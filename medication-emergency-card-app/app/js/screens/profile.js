import { icon } from '../icons.js';
import { esc } from '../utils.js';

const BLOOD_TYPES = ['', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', "Don't know"];

function tagList(items, key) {
  if (!items.length) return '<div class="screen-lede" style="margin-top:0">None added yet.</div>';
  return `<div class="textarea-tags">${items.map((t, i) => `
    <span class="tag-pill">${esc(t)}<button type="button" data-action="remove-tag" data-key="${key}" data-index="${i}" aria-label="Remove">${icon('x', { size: '11px' })}</button></span>
  `).join('')}</div>`;
}

export function renderProfile(draft) {
  const field = (key, label, opts = {}) => `
    <label class="field">
      <span class="flabel">${esc(label)}</span>
      <input id="pf-${key}" data-field="${key}" data-action="profile-field" value="${esc(draft[key] ?? '')}"
        ${opts.type ? `type="${opts.type}"` : ''} ${opts.placeholder ? `placeholder="${esc(opts.placeholder)}"` : ''} />
    </label>
  `;

  return `
    <div class="screen-body">
      <div class="manual-head" style="margin-bottom:6px">
        <div class="screen-title" style="margin-top:0">Card details</div>
        <button type="button" class="link-btn" data-action="cancel-profile">Cancel</button>
      </div>
      <div class="screen-lede">This is what a stranger sees on your emergency card. Only add what you'd want a paramedic to know.</div>

      <div class="field-list" style="margin-top:16px">
        ${field('name', 'Full name', { placeholder: 'e.g. Jordan Ellis' })}
        <div class="field-grid">
          ${field('dob', 'Date of birth', { type: 'date' })}
          <label class="field">
            <span class="flabel">Blood type</span>
            <select data-field="bloodType" data-action="profile-field">
              ${BLOOD_TYPES.map((b) => `<option value="${esc(b)}" ${draft.bloodType === b ? 'selected' : ''}>${b ? esc(b) : 'Not set'}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="field-grid">
          ${field('idLabel', 'ID type', { placeholder: 'e.g. NHS, Medicare' })}
          ${field('idNumber', 'ID number', { placeholder: 'optional' })}
        </div>

        <div>
          <span class="flabel">Allergies</span>
          ${tagList(draft.allergies, 'allergies')}
          <div class="tag-add-row">
            <input id="tag-allergies" data-field="allergyDraft" data-action="tag-draft-field" data-key="allergies" value="${esc(draft.allergyDraft || '')}" placeholder="e.g. Penicillin — anaphylaxis" />
            <button type="button" class="btn-small" data-action="add-tag" data-key="allergies">Add</button>
          </div>
        </div>

        <div>
          <span class="flabel">Conditions</span>
          ${tagList(draft.conditions, 'conditions')}
          <div class="tag-add-row">
            <input id="tag-conditions" data-field="conditionDraft" data-action="tag-draft-field" data-key="conditions" value="${esc(draft.conditionDraft || '')}" placeholder="e.g. Type 2 diabetes" />
            <button type="button" class="btn-small" data-action="add-tag" data-key="conditions">Add</button>
          </div>
        </div>

        <div class="manual-head" style="margin-top:8px"><div class="title" style="font-size:13.5px">If you can't speak</div></div>
        ${field('kinName', 'Next of kin — name', { placeholder: 'e.g. Ruth Adeyemi' })}
        <div class="field-grid">
          ${field('kinRelation', 'Relationship', { placeholder: 'e.g. sister' })}
          ${field('kinPhone', 'Phone', { type: 'tel', placeholder: '+44 …' })}
        </div>

        <div class="manual-head" style="margin-top:8px"><div class="title" style="font-size:13.5px">GP / clinician</div></div>
        ${field('gpName', 'GP name', { placeholder: 'e.g. Dr H. Whitmore' })}
        <div class="field-grid">
          ${field('gpPractice', 'Practice', { placeholder: 'e.g. Fairfield Surgery' })}
          ${field('gpPhone', 'Phone', { type: 'tel' })}
        </div>

        <button type="button" class="btn-primary" data-action="save-profile" style="margin-top:8px">Save card details</button>
      </div>
    </div>
  `;
}
