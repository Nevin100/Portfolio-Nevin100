import { create } from "zustand";

export const THEMES = { dark: "ember-dark", light: "ember-light" };
const STORAGE_KEY = "nevin-portfolio-theme";

// Older visits may have stored one of the 34 retired DaisyUI themes; fall back to dark.
// Guarded so the build time prerender (no window) can import this store.
const stored = typeof window === "undefined" ? null : window.localStorage.getItem(STORAGE_KEY);
const initial = Object.values(THEMES).includes(stored) ? stored : THEMES.dark;

const useThemeStore = create((set, get) => ({
  theme: initial,
  setTheme: (theme) => {
    localStorage.setItem(STORAGE_KEY, theme);
    set({ theme });
  },
  toggleTheme: () => {
    get().setTheme(get().theme === THEMES.dark ? THEMES.light : THEMES.dark);
  },
}));

export default useThemeStore;
