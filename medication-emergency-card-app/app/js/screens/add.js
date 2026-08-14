import { icon } from '../icons.js';
import { esc, clampInt } from '../utils.js';

function scanIdleBlock() {
  return `
    <div class="scan-box">
      <div class="scan-frame">
        <div class="scan-frame-guide"></div>
        <div class="scan-idle-hint">
          ${icon('camera', { size: '30px' })}
          <div class="txt">FIT THE BOX IN THE FRAME</div>
        </div>
      </div>
      <button type="button" class="btn-scan" data-action="start-scan">${icon('cameraFill', { size: '19px' })}Scan the box</button>
      <div class="scan-note">Nothing is saved until you confirm what we read. (Simulated scan — this demo doesn't run real label recognition yet.)</div>
    </div>
    <button type="button" class="btn-manual-link" data-action="open-manual">Enter manually instead</button>
  `;
}

function scanBusyBlock() {
  return `
    <div class="scan-busy-box">
      <div class="scan-busy-frame">
        <div class="scan-box-shape"></div>
        <div class="scanline"></div>
      </div>
      <div class="scan-busy-label">${icon('circleNotch', { size: '15px', spin: true })}Reading the label…</div>
    </div>
  `;
}

function scanFailedBlock() {
  return `
    <div class="scan-fail-box">
      <div class="scan-fail-body">
        ${icon('warningFill', { size: '20px' })}
        <div>
          <div class="title">Couldn't read the strength</div>
          <div class="desc">Glare across the front panel. Tilt the box away from the light, or type the details in yourself — a wrong strength is worse than a slower entry.</div>
        </div>
      </div>
      <div class="scan-fail-actions">
        <button type="button" class="btn-accent-outline flex1" data-action="start-scan">Retake photo</button>
        <button type="button" class="btn-outline flex1" data-action="open-manual">Enter manually</button>
      </div>
    </div>
  `;
}

function scanReviewBlock(result) {
  const rows = [
    { label: 'Medication name', value: `${result.name} ${result.strength}`, tag: 'read' },
    { label: 'What it’s for', value: result.purpose, tag: 'guessed' },
    { label: 'Pills per pack', value: `${result.perPack} tablets`, tag: 'read' },
    { label: 'Doses per day', value: `${result.perDay} at night`, tag: 'from label' },
    { label: 'Pills per dose', value: `${result.perDose} tablet`, tag: 'from label' },
  ];
  return `
    <div class="review-box">
      <div class="review-head">${icon('checkCircleFill', { size: '18px' })}<div class="title">Read from the box — check each line</div></div>
      <div class="review-body">
        ${rows.map((r) => `
          <div class="review-row">
            <div class="label">${esc(r.label)}</div>
            <div class="valwrap">
              <div class="val">${esc(r.value)}</div>
              <div class="tag ${r.tag.replace(/\s+/g, '-')}">${esc(r.tag)}</div>
            </div>
          </div>
        `).join('')}
        <div class="review-note">Packs on hand and how many days ahead to warn you can't come off a box — we've assumed 1 pack and ${result.warn} days.</div>
        <div class="review-actions">
          <button type="button" class="btn-accent-outline flex1" data-action="confirm-scan">Add to my list</button>
          <button type="button" class="btn-outline" data-action="open-manual">Edit fields</button>
        </div>
      </div>
    </div>
  `;
}

function manualBlock(form, isOpen) {
  if (!isOpen) return '';
  const perPack = clampInt(form.perPack, 0);
  const packs = clampInt(form.packs, 0);
  const perDay = clampInt(form.perDay, 0);
  const perDose = clampInt(form.perDose, 0);
  const perDayPills = perDay * perDose;
  const previewDays = perDayPills ? Math.floor((perPack * packs) / perDayPills) : 0;
  const previewText = previewDays ? `${perPack * packs} pills · ${previewDays} days of supply` : 'fill the numbers to see days of supply';

  const field = (key, label, opts = {}) => `
    <label class="field">
      <span class="flabel">${esc(label)}</span>
      <input id="mf-${key}" data-field="${key}" data-action="manual-field" value="${esc(form[key] ?? '')}"
        ${opts.type ? `type="${opts.type}"` : ''} ${opts.placeholder ? `placeholder="${esc(opts.placeholder)}"` : ''}
        ${opts.min !== undefined ? `min="${opts.min}"` : ''} />
    </label>
  `;

  return `
    <div class="manual-box">
      <div class="manual-head">
        <div class="title">Enter manually</div>
        <button type="button" class="link-btn" data-action="close-manual">Close</button>
      </div>
      <div class="field-list">
        ${field('name', 'Medication name', { placeholder: 'e.g. Amitriptyline' })}
        ${field('strength', 'Strength / dose', { placeholder: 'e.g. 10 mg' })}
        ${field('purpose', 'What it’s for', { placeholder: 'e.g. nerve pain' })}
        <div class="field-grid">
          ${field('perPack', 'Pills per pack', { type: 'number', min: 1 })}
          ${field('packs', 'Packs on hand', { type: 'number', min: 0 })}
          ${field('perDay', 'Doses per day', { type: 'number', min: 1 })}
          ${field('perDose', 'Pills per dose', { type: 'number', min: 1 })}
        </div>
        ${field('warn', 'Warn me this many days ahead', { type: 'number', min: 0 })}
        <div class="form-preview">
          <div class="lbl">That's</div>
          <div class="val">${esc(previewText)}</div>
        </div>
        <button type="button" class="btn-primary" data-action="submit-manual">Add to my list</button>
      </div>
    </div>
  `;
}

export function renderAdd(ui) {
  let scanBlock = '';
  if (!ui.manualOpen) {
    if (ui.scanStatus === 'busy') scanBlock = scanBusyBlock();
    else if (ui.scanStatus === 'failed') scanBlock = scanFailedBlock();
    else if (ui.scanStatus === 'review') scanBlock = scanReviewBlock(ui.scanResult);
    else scanBlock = scanIdleBlock();
  }

  return `
    <div class="screen-body">
      <div class="screen-eyebrow">Add a medication</div>
      <div class="screen-title">Add</div>
      <div class="screen-lede">The box already carries the name, the strength and the pack size. Photograph it rather than typing it.</div>

      ${scanBlock}
      ${manualBlock(ui.manualForm, ui.manualOpen)}
    </div>
  `;
}
