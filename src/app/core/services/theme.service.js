const STORAGE_KEY = 'gl.theme';

function readInitial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) { /* noop */ }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function apply(t) {
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem(STORAGE_KEY, t); } catch (e) { /* noop */ }
}

export const ThemeService = [function () {
  const state = { theme: readInitial() };
  return {
    get theme() { return state.theme; },
    init() { apply(state.theme); },
    toggle() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      apply(state.theme);
    },
    set(t) {
      state.theme = t;
      apply(state.theme);
    },
  };
}];
