// Google Analytics, off by default. Set VITE_GA_ID (a G-XXXX measurement id)
// in the host's environment to turn it on. Even then, the script only loads
// after the visitor chooses Allow on the consent banner.

export const GA_ID = import.meta.env.VITE_GA_ID || "";
export const CONSENT_KEY = "nevin-portfolio-analytics";

export function readConsent() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice simply lasts for this visit.
  }
}

let loaded = false;

export function loadAnalytics() {
  if (loaded || !GA_ID || typeof window === "undefined") return;
  loaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
}
