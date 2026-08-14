const PATHS = {
  firstAidFill: '<rect x="2" y="5" width="20" height="15" rx="3" fill="currentColor"/><path d="M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1Z" fill="currentColor"/><rect x="10.2" y="9" width="3.6" height="9" rx="1" fill="var(--bg,#161826)"/><rect x="6.5" y="12.2" width="11" height="3.6" rx="1" fill="var(--bg,#161826)"/>',
  arrowRight: '<path d="M4 12h15.5M13 6l6.5 6-6.5 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  lockSimple: '<rect x="5" y="10.5" width="14" height="10" rx="2.2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="12" cy="15.2" r="1.4" fill="currentColor"/>',
  pill: '<rect x="3.5" y="8" width="17" height="8" rx="4" transform="rotate(-35 12 12)" stroke="currentColor" stroke-width="1.8" fill="none"/><line x1="12" y1="6.3" x2="8.3" y2="10" stroke="currentColor" stroke-width="1.8"/>',
  pillFill: '<rect x="3.5" y="8" width="17" height="8" rx="4" transform="rotate(-35 12 12)" fill="currentColor"/><path d="M11 7l-4 4" stroke="var(--bg,#161826)" stroke-width="1.6" stroke-linecap="round" transform="rotate(-35 12 12)"/>',
  plusCircle: '<circle cx="12" cy="12" r="8.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M12 8.2v7.6M8.2 12h7.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  plusCircleFill: '<circle cx="12" cy="12" r="8.8" fill="currentColor"/><path d="M12 8.2v7.6M8.2 12h7.6" stroke="var(--bg,#161826)" stroke-width="1.8" stroke-linecap="round"/>',
  checkCircleFill: '<circle cx="12" cy="12" r="8.8" fill="currentColor"/><path d="M8 12.3l2.6 2.6L16.3 9" stroke="var(--bg,#161826)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  clockCounterClockwise: '<path d="M4 9.5A8 8 0 1 1 4.8 15" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M4 5v4.5h4.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8.5V12l2.6 1.6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  camera: '<rect x="2.5" y="7" width="19" height="13" rx="2.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 7l1.4-2.3h5.2L16 7" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="3.4" stroke="currentColor" stroke-width="1.8" fill="none"/>',
  cameraFill: '<rect x="2.5" y="7" width="19" height="13" rx="2.5" fill="currentColor"/><path d="M8 7l1.4-2.3h5.2L16 7" fill="currentColor"/><circle cx="12" cy="13.7" r="3.4" fill="var(--on-accent,#232532)"/>',
  circleNotch: '<path d="M12 3.2a8.8 8.8 0 1 0 8.8 8.8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
  warningFill: '<path d="M12 2.5 22.5 20.5H1.5Z" fill="currentColor"/><rect x="11" y="9" width="2" height="6" rx="1" fill="var(--bg,#161826)"/><circle cx="12" cy="17.3" r="1.15" fill="var(--bg,#161826)"/>',
  warningCircle: '<circle cx="12" cy="12" r="8.8" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="11.1" y="6.8" width="1.8" height="6.4" rx=".9" fill="currentColor"/><circle cx="12" cy="16.4" r="1.1" fill="currentColor"/>',
  shareNetwork: '<circle cx="6" cy="12" r="2.6" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="17.5" cy="5.5" r="2.6" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="17.5" cy="18.5" r="2.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8.3 10.7l7-3.7M8.3 13.3l7 3.7" stroke="currentColor" stroke-width="1.8"/>',
  printer: '<path d="M6.5 8.5V3.5h11v5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/><rect x="2.5" y="8.5" width="19" height="8.5" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="6.5" y="13.5" width="11" height="7" fill="currentColor"/>',
  x: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  chevronDown: '<path d="M5 8l7 8 7-8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
};

export function icon(name, { size = '1em', className = '', spin = false } = {}) {
  const inner = PATHS[name] || '';
  const cls = ['icon', spin ? 'spin' : '', className].filter(Boolean).join(' ');
  return `<span class="${cls}" aria-hidden="true"><svg width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${inner}</svg></span>`;
}
