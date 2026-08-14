import { icon } from '../icons.js';

const TABS = [
  { key: 'today', label: 'Today', i: 'pill', iFill: 'pillFill' },
  { key: 'add', label: 'Add', i: 'plusCircle', iFill: 'plusCircleFill' },
  { key: 'card', label: 'Emergency', i: 'firstAidFill', iFill: 'firstAidFill' },
];

export function renderTabBar(activeTab) {
  return `
    <div class="tabbar" role="tablist">
      ${TABS.map((t) => {
        const active = activeTab === t.key;
        return `
          <button type="button" class="tab ${active ? 'active' : ''}" role="tab" aria-selected="${active}" data-action="go-tab" data-tab="${t.key}">
            ${icon(active ? t.iFill : t.i, { size: '21px' })}
            <span class="label">${t.label}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;
}
