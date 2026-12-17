// Calm Keel-Style Progress & Theme Store (bioswim_study_v2)
// Tracks completed study parts, unit flash quizzes (>=80%), verified Live Cases, and daily study habit days.

const STORAGE_KEY = 'bioswim_study_v2';
const THEME_KEY = 'bioswim_theme';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function defaultState() {
  return {
    partsDone: {},     // { u1: ['p1', 'p2'], ... }
    quizPassed: {},    // { u1: { score: 4, total: 4, passed: true } }
    casesSolved: {},   // { u1: { solved: true, summary: '...' } }
    studyDays: [],     // ['2026-12-15', ...]
    lastRoute: '#/u/u1'
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      partsDone: parsed.partsDone && typeof parsed.partsDone === 'object' ? parsed.partsDone : {},
      quizPassed: parsed.quizPassed && typeof parsed.quizPassed === 'object' ? parsed.quizPassed : {},
      casesSolved: parsed.casesSolved && typeof parsed.casesSolved === 'object' ? parsed.casesSolved : {},
      studyDays: Array.isArray(parsed.studyDays) ? parsed.studyDays : [],
      lastRoute: typeof parsed.lastRoute === 'string' ? parsed.lastRoute : '#/u/u1'
    };
  } catch {
    return defaultState();
  }
}

let state = loadState();
const listeners = new Set();

function recordStudyToday() {
  const d = todayIso();
  if (!state.studyDays.includes(d)) {
    state.studyDays.push(d);
    if (state.studyDays.length > 365) state.studyDays = state.studyDays.slice(-365);
  }
}

function saveAndNotify() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
  const snap = getProgress();
  for (const fn of listeners) {
    try { fn(snap); } catch { /* ignore */ }
  }
}

export function computeStreak(days) {
  if (!days || days.length === 0) return 0;
  const set = new Set(days);
  const today = new Date();
  let cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const todayStr = cursor.toISOString().slice(0, 10);
  if (!set.has(todayStr)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  let streak = 0;
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export function getProgress() {
  const partsDoneCount = Object.values(state.partsDone).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
  const quizzesPassedCount = Object.values(state.quizPassed).filter(q => q && q.passed).length;
  const casesSolvedCount = Object.values(state.casesSolved).filter(c => c && c.solved).length;
  return {
    partsDone: state.partsDone,
    quizPassed: state.quizPassed,
    casesSolved: state.casesSolved,
    studyDays: state.studyDays,
    streak: computeStreak(state.studyDays),
    partsDoneCount,
    quizzesPassedCount,
    casesSolvedCount,
    lastRoute: state.lastRoute
  };
}

export function subscribeProgress(fn) {
  listeners.add(fn);
  fn(getProgress());
  return () => listeners.delete(fn);
}

export function isPartDone(unitId, partId) {
  return Array.isArray(state.partsDone[unitId]) && state.partsDone[unitId].includes(partId);
}

export function togglePartDone(unitId, partId) {
  const list = Array.isArray(state.partsDone[unitId]) ? [...state.partsDone[unitId]] : [];
  const idx = list.indexOf(partId);
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.push(partId);
    recordStudyToday();
  }
  state.partsDone[unitId] = list;
  saveAndNotify();
  return idx < 0;
}

export function recordQuizResult(unitId, score, total) {
  const passed = total > 0 && score / total >= 0.8;
  const prev = state.quizPassed[unitId];
  state.quizPassed[unitId] = {
    score: prev && prev.score > score ? prev.score : score,
    total,
    passed: passed || Boolean(prev && prev.passed)
  };
  recordStudyToday();
  saveAndNotify();
  return { score, total, passed };
}

export function recordCaseSolved(unitId, summary) {
  state.casesSolved[unitId] = { solved: true, summary: String(summary || '') };
  recordStudyToday();
  saveAndNotify();
}

export function setLastRoute(route) {
  if (!route || route === '#/' || route === '#') return;
  state.lastRoute = route;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch { /* ignore */ }
}

export function resetProgress() {
  state = defaultState();
  saveAndNotify();
}

export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function setTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('bioswim-theme-change', { detail: next }));
  return next;
}
