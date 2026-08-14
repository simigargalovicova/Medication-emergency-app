import { icon } from '../icons.js';
import { fmtWeekdayShort, fmtShortDate, fmtConfirmed } from '../dates.js';
import { esc } from '../utils.js';
import { deriveMed } from '../state.js';

function medCard(m, now) {
  const chipClass = m.low ? 'chip low' : 'chip';
  const cells = m.cells.map((filled) => `<div class="foil-cell ${filled ? 'filled' : 'empty'}"></div>`).join('');
  const confirmedLine = `Last confirmed ${esc(fmtConfirmed(m.lastConfirmed, now))}${m.missedYesterday ? ' · yesterday’s dose missed' : ''}`;

  const actionBlock = m.done
    ? `<div class="dose-done"><span class="icon">${icon('checkCircleFill', { size: '17px' })}</span>${m.perDay > 1 ? `All ${m.perDay} doses taken today` : 'Dose taken today'}</div>`
    : `<button type="button" class="btn-primary dose-take-btn" data-action="take-dose" data-id="${esc(m.id)}">I took my dose</button>`;

  return `
    <div class="med-card">
      <div class="med-card-head">
        <div>
          <div class="med-name">${esc(m.name)}</div>
          <div class="med-dose">${esc(m.strength)} · ${esc(m.form)}</div>
          <div class="med-purpose">for ${esc(m.purpose || 'not stated')}</div>
        </div>
        <div class="${chipClass}">${m.daysLeft} day${m.daysLeft === 1 ? '' : 's'} left</div>
      </div>

      <div class="foil-row">
        <div class="foil-grid">${cells}</div>
        <div class="foil-divider"></div>
        <div class="foil-count">
          <div class="n">${m.pillsLeft}</div>
          <div class="label">pills</div>
        </div>
      </div>

      <div class="stock-line">
        <div class="stock">${m.packs > 1 ? `${m.packs} packs on hand` : `${m.pillsLeft} pills in one pack`}</div>
        <div class="runout">runs out ${esc(fmtShortDate(m.runOut))}</div>
      </div>

      ${actionBlock}

      <div class="med-actions">
        <button type="button" class="btn-ghost" data-action="undo-dose" data-id="${esc(m.id)}">${icon('clockCounterClockwise', { size: '13px' })}Undo</button>
        <button type="button" class="btn-ghost" data-action="add-pack" data-id="${esc(m.id)}">${icon('plus', { size: '13px' })}Add pack</button>
      </div>
      <div class="med-confirmed">${confirmedLine}</div>
    </div>
  `;
}

export function renderToday(data, now) {
  const meds = data.meds.map((m) => deriveMed(m, now));
  const total = meds.reduce((a, m) => a + m.perDay, 0);
  const taken = meds.reduce((a, m) => a + Math.min(m.takenToday, m.perDay), 0);
  const nextPending = meds.find((m) => m.pending);
  const pct = total ? (taken / total) * 100 : 0;

  const list = meds.length
    ? `<div class="med-list">${meds.map((m) => medCard(m, now)).join('')}</div>`
    : `<div class="today-empty">No medications yet. Head to <strong>Add</strong> to scan a box or enter one by hand.</div>`;

  return `
    <div class="screen-body">
      <div class="today-head">
        <div>
          <div class="screen-eyebrow">${esc(fmtWeekdayShort(now))}</div>
          <div class="screen-title">Today</div>
        </div>
        <button type="button" class="lock-link-btn" data-action="go-lock">${icon('lockSimple', { size: '13px' })}Lock screen</button>
      </div>

      <div class="today-summary">
        <div class="count">${taken} of ${total} dose${total === 1 ? '' : 's'} taken today</div>
        <div class="next">${nextPending ? `next: ${esc(nextPending.name)}` : 'all done'}</div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

      ${list}

      ${meds.length ? '<div class="today-foot">Counts are what your emergency card shows. Confirming a dose keeps both correct.</div>' : ''}
    </div>
  `;
}
