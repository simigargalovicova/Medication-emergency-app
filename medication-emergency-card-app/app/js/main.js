import { createStore, load, demoData, uid, takeDose, undoDose, addPack, emptyProfile } from './state.js';
import { fmtTime } from './dates.js';
import { renderLock } from './screens/lock.js';
import { renderToday } from './screens/today.js';
import { renderAdd } from './screens/add.js';
import { renderCard } from './screens/card.js';
import { renderProfile } from './screens/profile.js';
import { renderOnboarding } from './screens/onboarding.js';
import { renderShared } from './screens/shared.js';
import { renderTabBar } from './screens/tabbar.js';
import { renderToast } from './screens/toast.js';
import { encodeShareUrl, decodeShareHash } from './share.js';
import { renderPrintCard } from './print.js';
import { clampInt } from './utils.js';

function emptyProfileDraft(p) {
  return { ...p, allergyDraft: '', conditionDraft: '' };
}

const DEMO_SCAN_RESULT = {
  name: 'Amitriptyline', strength: '10 mg', form: '1 tablet',
  purpose: 'nerve pain', schedule: '21:00, at night',
  prescriber: 'not stated', pharmacy: 'not stated',
  perPack: 28, perDay: 1, perDose: 1, warn: 14,
};

const initial = load();
const store = createStore(initial || { profile: null, meds: [], updatedAt: null });

const ui = {
  tab: initial ? 'today' : 'onboarding',
  fromLock: false,
  scanStatus: 'idle',
  hasScannedOnce: false,
  scanResult: null,
  manualOpen: false,
  manualForm: { name: '', strength: '', purpose: '', perPack: '28', packs: '1', perDay: '1', perDose: '1', warn: '14' },
  profileDraft: null,
  profileReturnTab: 'card',
  toast: null,
};

let toastTimer = null;
function showToast(msg) {
  clearTimeout(toastTimer);
  ui.toast = msg;
  render();
  toastTimer = setTimeout(() => { ui.toast = null; render(); }, 2600);
}

let scanTimer = null;

const appEl = document.getElementById('app');

function buildScreenHtml() {
  const now = new Date();
  const data = store.get();

  if (ui.tab === 'profile') {
    return { html: renderProfile(ui.profileDraft), showTabs: false };
  }
  if (ui.tab === 'onboarding' || !data.profile) {
    return { html: renderOnboarding(), showTabs: false };
  }
  if (ui.tab === 'lock') {
    return { html: renderLock(data, now), showTabs: false };
  }
  if (ui.tab === 'today') {
    return { html: renderToday(data, now), showTabs: true };
  }
  if (ui.tab === 'add') {
    return { html: renderAdd(ui), showTabs: true };
  }
  if (ui.tab === 'card') {
    const locked = ui.fromLock;
    return { html: renderCard(data, now, { readOnly: locked, showBackToLock: locked }), showTabs: true };
  }
  return { html: '', showTabs: false };
}

function currentSharedSnapshot() {
  return decodeShareHash(window.location.hash);
}

function render() {
  const active = document.activeElement;
  let focusInfo = null;
  if (active && appEl.contains(active) && active.id) {
    focusInfo = { id: active.id, start: active.selectionStart, end: active.selectionEnd };
  }

  if (window.location.hash.startsWith('#/shared/')) {
    appEl.innerHTML = `<div class="screen">${renderShared(currentSharedSnapshot(), new Date())}</div>`;
  } else {
    const { html, showTabs } = buildScreenHtml();
    appEl.innerHTML = `
      <div class="screen">${html}</div>
      ${showTabs ? renderTabBar(ui.tab) : ''}
      ${renderToast(ui.toast)}
    `;
  }

  if (focusInfo) {
    const el = document.getElementById(focusInfo.id);
    if (el && typeof el.focus === 'function') {
      el.focus();
      if (typeof el.setSelectionRange === 'function' && focusInfo.start != null) {
        try { el.setSelectionRange(focusInfo.start, focusInfo.end); } catch { /* not a text input */ }
      }
    }
  }
}

function goTab(tab) {
  ui.tab = tab;
  ui.fromLock = false;
  render();
}

function startScan() {
  if (ui.scanStatus === 'busy') return;
  clearTimeout(scanTimer);
  ui.scanStatus = 'busy';
  ui.manualOpen = false;
  render();
  const first = !ui.hasScannedOnce;
  scanTimer = setTimeout(() => {
    if (ui.tab !== 'add') return;
    ui.hasScannedOnce = true;
    if (first) {
      ui.scanStatus = 'failed';
    } else {
      ui.scanResult = DEMO_SCAN_RESULT;
      ui.scanStatus = 'review';
    }
    render();
  }, first ? 1700 : 2000);
}

function confirmScan() {
  const r = ui.scanResult || DEMO_SCAN_RESULT;
  const med = {
    id: uid('m'), name: r.name, strength: r.strength, form: r.form, purpose: r.purpose, schedule: r.schedule,
    prescriber: r.prescriber, pharmacy: r.pharmacy, perPack: r.perPack, perDay: r.perDay, perDose: r.perDose,
    warn: r.warn, pillsLeft: r.perPack, doseLog: [], history: [],
  };
  store.update((d) => ({ ...d, meds: [...d.meds, med] }));
  ui.scanStatus = 'idle';
  ui.scanResult = null;
  ui.tab = 'today';
  render();
  showToast(`${med.name} added · confirm tonight’s dose to start the count`);
}

function submitManual() {
  const f = ui.manualForm;
  const name = f.name.trim();
  if (!name) { showToast('Enter a medication name first'); return; }
  const perPack = clampInt(f.perPack, 28, 1);
  const packs = clampInt(f.packs, 1, 0);
  const perDay = clampInt(f.perDay, 1, 1);
  const perDose = clampInt(f.perDose, 1, 1);
  const warn = clampInt(f.warn, 14, 0);
  const med = {
    id: uid('m'), name, strength: f.strength.trim() || 'not stated', form: `${perDose} tablet${perDose === 1 ? '' : 's'} per dose`,
    purpose: f.purpose.trim() || 'not stated', schedule: `${perDay}× daily`,
    prescriber: 'not stated', pharmacy: 'not stated',
    perPack, perDay, perDose, warn, pillsLeft: perPack * packs, doseLog: [], history: [],
  };
  store.update((d) => ({ ...d, meds: [...d.meds, med] }));
  ui.manualOpen = false;
  ui.manualForm = { name: '', strength: '', purpose: '', perPack: '28', packs: '1', perDay: '1', perDose: '1', warn: '14' };
  ui.tab = 'today';
  render();
  showToast(`${med.name} added by hand · check it on your card`);
}

function openProfileEditor() {
  const data = store.get();
  ui.profileDraft = emptyProfileDraft(data.profile || emptyProfile());
  ui.profileReturnTab = ui.tab === 'onboarding' ? 'today' : ui.tab;
  ui.tab = 'profile';
  render();
}

function saveProfile() {
  const { allergyDraft, conditionDraft, ...profile } = ui.profileDraft;
  const data = store.get();
  store.set({ ...data, profile, updatedAt: new Date().toISOString() });
  ui.profileDraft = null;
  ui.tab = ui.profileReturnTab;
  render();
  showToast('Card details saved');
}

async function shareCard() {
  const data = store.get();
  const url = encodeShareUrl(data);
  const name = data.profile?.name || 'my';
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Emergency medication card', text: `${name}’s emergency medication card`, url });
      return;
    }
  } catch {
    return; // user cancelled the native share sheet
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast('Link copied · opens read-only, no app needed');
  } catch {
    showToast('Could not copy the link automatically');
  }
}

function printCard() {
  const data = store.get();
  const root = document.getElementById('print-root');
  if (root) root.innerHTML = renderPrintCard(data, new Date());
  window.print();
}

function handleClick(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  const data = store.get();
  const now = new Date();

  switch (action) {
    case 'start-demo':
      store.set(demoData());
      ui.tab = 'today';
      render();
      break;
    case 'start-fresh':
      store.set({ profile: null, meds: [], updatedAt: null });
      openProfileEditor();
      break;
    case 'go-tab':
      goTab(target.dataset.tab);
      break;
    case 'go-lock':
      ui.tab = 'lock'; ui.fromLock = false; render();
      break;
    case 'unlock':
      ui.tab = 'today'; ui.fromLock = false; render();
      break;
    case 'open-card-from-lock':
      ui.tab = 'card'; ui.fromLock = true; render();
      break;
    case 'take-dose': {
      const id = target.dataset.id;
      const med = data.meds.find((m) => m.id === id);
      store.update((d) => ({ ...d, meds: takeDose(d.meds, id, now) }));
      if (med) showToast(`Dose confirmed · ${med.name} · ${fmtTime(now)}`);
      break;
    }
    case 'undo-dose': {
      const id = target.dataset.id;
      const med = data.meds.find((m) => m.id === id);
      const hadHistory = med && med.history && med.history.length > 0;
      store.update((d) => ({ ...d, meds: undoDose(d.meds, id) }));
      showToast(hadHistory ? `Reverted · ${med.name}` : `Nothing to undo for ${med ? med.name : 'this medication'}`);
      break;
    }
    case 'add-pack': {
      const id = target.dataset.id;
      const med = data.meds.find((m) => m.id === id);
      store.update((d) => ({ ...d, meds: addPack(d.meds, id) }));
      if (med) showToast(`+${med.perPack} pills · ${med.name}`);
      break;
    }
    case 'start-scan':
      startScan();
      break;
    case 'open-manual':
      ui.manualOpen = true; ui.scanStatus = 'idle'; render();
      break;
    case 'close-manual':
      ui.manualOpen = false; render();
      break;
    case 'confirm-scan':
      confirmScan();
      break;
    case 'submit-manual':
      submitManual();
      break;
    case 'edit-profile':
      openProfileEditor();
      break;
    case 'cancel-profile':
      ui.profileDraft = null;
      ui.tab = ui.profileReturnTab;
      render();
      break;
    case 'save-profile':
      saveProfile();
      break;
    case 'add-tag': {
      const key = target.dataset.key;
      const draftKey = `${key === 'allergies' ? 'allergy' : 'condition'}Draft`;
      const val = (ui.profileDraft[draftKey] || '').trim();
      if (!val) break;
      ui.profileDraft[key] = [...ui.profileDraft[key], val];
      ui.profileDraft[draftKey] = '';
      render();
      break;
    }
    case 'remove-tag': {
      const key = target.dataset.key;
      const idx = parseInt(target.dataset.index, 10);
      ui.profileDraft[key] = ui.profileDraft[key].filter((_, i) => i !== idx);
      render();
      break;
    }
    case 'share-card':
      shareCard();
      break;
    case 'print-card':
      printCard();
      break;
    default:
      break;
  }
}

function handleInput(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  if (action === 'manual-field') {
    ui.manualForm[target.dataset.field] = target.value;
    render();
  } else if (action === 'profile-field') {
    ui.profileDraft[target.dataset.field] = target.value;
    if (target.tagName === 'SELECT') render();
  } else if (action === 'tag-draft-field') {
    ui.profileDraft[target.dataset.field] = target.value;
  }
}

function handleChange(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  if (target.dataset.action === 'profile-field' && target.tagName === 'SELECT') {
    ui.profileDraft[target.dataset.field] = target.value;
    render();
  }
}

function handleKeydown(e) {
  const target = e.target.closest('[data-action="tag-draft-field"]');
  if (!target || e.key !== 'Enter') return;
  e.preventDefault();
  const key = target.dataset.key;
  const addBtn = target.parentElement.querySelector('[data-action="add-tag"]');
  if (addBtn) addBtn.click();
}

appEl.addEventListener('click', handleClick);
appEl.addEventListener('input', handleInput);
appEl.addEventListener('change', handleChange);
appEl.addEventListener('keydown', handleKeydown);
window.addEventListener('hashchange', render);

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* offline support is best-effort */ });
  });
}
