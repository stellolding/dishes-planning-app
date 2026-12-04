// Everything is kept in this browser's localStorage.
const SETTINGS = 'jtcsm.settings';
const LOG = 'jtcsm.cooked';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
}

export function loadSettings() { return { lc: false, ...read(SETTINGS, {}) }; }
export function saveSettings(patch) { write(SETTINGS, { ...loadSettings(), ...patch }); }

// Cooked log: [{ id, date: 'YYYY-MM-DD', occasion, dishes: [names] }], newest last.
// Dishes are stored by name so the log survives reordering the dish list.
export function loadLog() { return read(LOG, []); }
export function logCooked(occasion, dishes) {
  const d = new Date();
  const date = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const entry = { id: Date.now().toString(36), date, occasion, dishes };
  write(LOG, [...loadLog(), entry]);
  return entry;
}
export function unlogCooked(id) { write(LOG, loadLog().filter((e) => e.id !== id)); }
