import { icon } from '../icons.js';
import { fmtWeekdayDate, fmtTime } from '../dates.js';
import { esc } from '../utils.js';

export function renderLock(data, now) {
  const medCount = data.meds.length;
  const allergyCount = data.profile.allergies.length;
  const subParts = [];
  subParts.push(`${medCount} medication${medCount === 1 ? '' : 's'}`);
  if (allergyCount) subParts.push('allergies');
  subParts.push('no passcode needed');

  return `
    <div class="lock">
      <div class="lock-clock">
        <div class="lock-date">${esc(fmtWeekdayDate(now))}</div>
        <div class="lock-time">${esc(fmtTime(now))}</div>
      </div>
      <div>
        <button type="button" class="lock-card-btn" data-action="open-card-from-lock">
          ${icon('firstAidFill', { size: '26px' })}
          <div class="flex1">
            <div class="title">Medical card</div>
            <div class="sub">${esc(subParts.join(' · '))}</div>
          </div>
          <span class="chev">${icon('arrowRight', { size: '17px' })}</span>
        </button>
        <div class="lock-hint">${icon('lockSimple', { size: '13px' })}Phone locked · card is read-only</div>
        <button type="button" class="lock-unlock" data-action="unlock">Unlock (demo)</button>
      </div>
    </div>
  `;
}
