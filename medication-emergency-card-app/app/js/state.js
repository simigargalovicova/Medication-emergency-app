import { dateKey, isSameDay, isYesterday, addDays, fmtShortDate, fmtConfirmed, fmtUpdatedAt } from './dates.js';

const STORAGE_KEY = 'medcard:v1';

export function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function emptyProfile() {
  return {
    name: '', dob: '', idLabel: 'ID', idNumber: '', bloodType: '',
    allergies: [], conditions: [],
    kinName: '', kinRelation: '', kinPhone: '',
    gpName: '', gpPractice: '', gpPhone: '',
  };
}

export function demoData() {
  const now = new Date();
  const today = (h, m) => { const d = new Date(now); d.setHours(h, m, 0, 0); return d.toISOString(); };
  const yesterday = (h, m) => { const d = addDays(now, -1); d.setHours(h, m, 0, 0); return d.toISOString(); };
  return {
    profile: {
      name: 'Miriam Okonkwo', dob: '1971-03-04', idLabel: 'NHS', idNumber: '485 777 3456', bloodType: 'O+',
      allergies: ['Penicillin — anaphylaxis', 'Codeine — severe nausea'],
      conditions: ['Type 2 diabetes', 'Hypothyroidism', 'Generalised anxiety'],
      kinName: 'Ruth Adeyemi', kinRelation: 'sister', kinPhone: '+44 7700 900461',
      gpName: 'Dr H. Whitmore', gpPractice: 'Fairfield Surgery', gpPhone: '020 7946 0102',
    },
    meds: [
      { id: 'levo', name: 'Levothyroxine', strength: '50 mcg', form: '1 tablet', purpose: 'hypothyroidism', schedule: '07:00, empty stomach', prescriber: 'Dr H. Whitmore', pharmacy: 'Boots Fairfield', perPack: 28, perDay: 1, perDose: 1, warn: 10, pillsLeft: 11, doseLog: [today(7, 4)], history: [] },
      { id: 'metf', name: 'Metformin MR', strength: '1000 mg', form: '1 tablet', purpose: 'type 2 diabetes', schedule: '18:30, with food', prescriber: 'Dr H. Whitmore', pharmacy: 'Boots Fairfield', perPack: 28, perDay: 1, perDose: 1, warn: 14, pillsLeft: 9, doseLog: [yesterday(18, 41)], history: [] },
      { id: 'sert', name: 'Sertraline', strength: '100 mg', form: '1 tablet', purpose: 'generalised anxiety', schedule: '08:00', prescriber: 'Dr A. Bhatt (psychiatry)', pharmacy: 'Boots Fairfield', perPack: 28, perDay: 1, perDose: 1, warn: 10, pillsLeft: 22, doseLog: [today(8, 12)], history: [] },
    ],
    updatedAt: now.toISOString(),
  };
}

function emptyData() {
  return { profile: emptyProfile(), meds: [], updatedAt: null };
}

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    parsed.meds = Array.isArray(parsed.meds) ? parsed.meds : [];
    parsed.profile = parsed.profile ? { ...emptyProfile(), ...parsed.profile } : emptyProfile();
    return parsed;
  } catch {
    return null;
  }
}

export function save(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // storage unavailable (private mode / quota) — app still works for the session
  }
}

export function createStore(initial) {
  let data = initial || emptyData();
  const listeners = new Set();
  function notify() { listeners.forEach((fn) => fn(data)); }
  return {
    get: () => data,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    set: (next) => { data = next; save(data); notify(); },
    update: (fn) => {
      data = { ...fn(data), updatedAt: new Date().toISOString() };
      save(data);
      notify();
    },
    replace: (next) => { data = next; save(data); notify(); },
  };
}

// ---------- medication math ----------

export function perDayPills(m) { return m.perDay * m.perDose; }

export function dosesToday(m, ref) {
  return (m.doseLog || []).filter((t) => isSameDay(t, ref)).length;
}

export function dosesOnDay(m, ref) {
  return (m.doseLog || []).filter((t) => isYesterday(t, ref)).length;
}

export function daysLeft(m) {
  const perDay = perDayPills(m);
  if (!perDay) return 0;
  return Math.floor(m.pillsLeft / perDay);
}

export function isLowStock(m) {
  return daysLeft(m) <= m.warn;
}

export function runOutDate(ref, m) {
  return addDays(ref, daysLeft(m));
}

export function packsOnHand(m) {
  if (!m.perPack) return 0;
  return Math.ceil(m.pillsLeft / m.perPack);
}

export function foilCells(m) {
  const size = Math.max(1, Math.min(m.perPack || 28, 28));
  const inSheet = m.pillsLeft === 0 ? 0 : (m.pillsLeft % size === 0 ? size : m.pillsLeft % size);
  const cells = [];
  for (let i = 0; i < size; i++) cells.push(i < inSheet);
  return cells;
}

export function deriveMed(m, ref) {
  const taken = dosesToday(m, ref);
  const pending = taken < m.perDay;
  const missedYesterday = dosesOnDay(m, ref) < m.perDay;
  const dl = daysLeft(m);
  return {
    ...m,
    takenToday: taken,
    pending,
    done: !pending,
    low: isLowStock(m),
    daysLeft: dl,
    runOut: runOutDate(ref, m),
    packs: packsOnHand(m),
    cells: foilCells(m),
    missedYesterday,
    lastConfirmed: m.doseLog && m.doseLog.length ? m.doseLog[m.doseLog.length - 1] : null,
  };
}

function snapshot(m) {
  return { pillsLeft: m.pillsLeft, doseLog: [...(m.doseLog || [])] };
}

export function takeDose(meds, id, ref) {
  return meds.map((m) => {
    if (m.id !== id) return m;
    if (dosesToday(m, ref) >= m.perDay) return m;
    const history = [...(m.history || []), snapshot(m)].slice(-20);
    return {
      ...m,
      pillsLeft: Math.max(0, m.pillsLeft - m.perDose),
      doseLog: [...(m.doseLog || []), ref.toISOString()],
      history,
    };
  });
}

export function undoDose(meds, id) {
  return meds.map((m) => {
    if (m.id !== id) return m;
    const history = m.history || [];
    if (!history.length) return m;
    const prev = history[history.length - 1];
    return { ...m, pillsLeft: prev.pillsLeft, doseLog: prev.doseLog, history: history.slice(0, -1) };
  });
}

export function addPack(meds, id) {
  return meds.map((m) => {
    if (m.id !== id) return m;
    const history = [...(m.history || []), snapshot(m)].slice(-20);
    return { ...m, pillsLeft: m.pillsLeft + m.perPack, history };
  });
}

export function removeMed(meds, id) {
  return meds.filter((m) => m.id !== id);
}

export { fmtShortDate, fmtConfirmed, fmtUpdatedAt, dateKey };
