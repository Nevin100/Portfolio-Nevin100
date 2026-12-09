/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";

// Base motion curve from the landing-page-design skill (B7).
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Variable"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono Variable"', "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        DEFAULT: EASE_OUT,
        out: EASE_OUT,
      },
      transitionDuration: {
        DEFAULT: "300ms",
      },
      colors: {
        // Data tone: a warm bone (ink in light). Ember stays the only colour accent.
        signal: "rgb(var(--signal-rgb) / <alpha-value>)",
      },
      maxWidth: {
        hero: "680px",
      },
      boxShadow: {
        // Accent tinted depth. Backgrounds stay flat; depth comes from shadows.
        ember: "0 24px 64px -24px rgb(var(--ember-rgb) / 0.35), 0 8px 24px -12px rgb(0 0 0 / 0.5)",
        "ember-lg": "0 40px 96px -32px rgb(var(--ember-rgb) / 0.45), 0 16px 40px -16px rgb(0 0 0 / 0.6)",
        signal: "0 24px 64px -24px rgb(var(--signal-rgb) / 0.12), 0 8px 24px -12px rgb(0 0 0 / 0.5)",
        lift: "0 16px 40px -16px rgb(0 0 0 / 0.55)",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        "ember-dark": {
          primary: "#FF6B2C",
          "primary-content": "#000000",
          secondary: "#FFFFFF",
          "secondary-content": "#000000",
          accent: "#FF6B2C",
          "accent-content": "#000000",
          neutral: "#272727",
          "neutral-content": "#FFFFFF",
          "base-100": "#131209",
          "base-200": "#1F1F1F",
          "base-300": "#272727",
          "base-content": "#EDEBE5",
          info: "#7DB4FF",
          success: "#4ADE80",
          warning: "#FACC15",
          error: "#F87171",
          "--rounded-box": "1rem",
          "--rounded-btn": "0.75rem",
          "--ember-rgb": "255 107 44",
          "--signal-rgb": "237 233 222",
          "--line": "#2C2B27",
          "--line-strong": "#3A3934",
          "color-scheme": "dark",
        },
      },
      {
        "ember-light": {
          primary: "#E8551A",
          "primary-content": "#FFFFFF",
          secondary: "#0C0A09",
          "secondary-content": "#FFFFFF",
          accent: "#E8551A",
          "accent-content": "#FFFFFF",
          neutral: "#E7E5E4",
          "neutral-content": "#0C0A09",
          "base-100": "#F5F3EE",
          "base-200": "#FFFFFF",
          "base-300": "#EEEBE4",
          "base-content": "#151410",
          info: "#2563EB",
          success: "#16A34A",
          warning: "#CA8A04",
          error: "#DC2626",
          "--rounded-box": "1rem",
          "--rounded-btn": "0.75rem",
          "--ember-rgb": "232 85 26",
          "--signal-rgb": "28 26 21",
          "--line": "#E4E0D8",
          "--line-strong": "#D3CEC4",
          "color-scheme": "light",
        },
      },
    ],
    darkTheme: "ember-dark",
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
};
