// Site wide links and navigation, shared by the nav, footer and contact section.

export const RESUME_URL =
  "https://drive.google.com/file/d/16VLBmsq81isXFO0bdsenJY0wtugAIzi-/view?usp=sharing";

export const EMAIL = "nevinbali10@gmail.com";

export const SOCIALS = {
  github: "https://github.com/Nevin100",
  linkedin: "https://www.linkedin.com/in/nevinbali1012/",
  x: "https://x.com/nevvv_devvv",
  instagram: "https://www.instagram.com/nevvv_devvvv/",
  devto: "https://dev.to/nevin100",
  hashnode: "https://nevinbali.hashnode.dev/",
  leetcode: "https://leetcode.com/u/Nevin_100/",
  geekroom: "https://www.geekroom.co.in/",
};

export const NAV_ITEMS = [
  { label: "Work", id: "work", path: "/work" },
  { label: "Experience", id: "experience", path: "/experience" },
  { label: "Geek Room", id: "geekroom", path: "/geekroom" },
  { label: "Growth", id: "growth", path: "/growth" },
  { label: "Stack", id: "stack", path: "/stack" },
  { label: "Contact", id: "contact", path: "/contact" },
];

// Old standalone pages now live as sections of the single home page.
// Each legacy path renders Home and scrolls to its section, so no links break.
export const SECTION_ROUTES = {
  "/about": "about",
  "/technologies": "stack",
  "/stack": "stack",
  "/experience": "experience",
  "/leadership": "leadership",
  "/faq": "faq",
  "/community": "geekroom",
  "/geekroom": "geekroom",
  "/geek-room": "geekroom",
  "/growth": "growth",
  "/writing": "growth",
  "/activities": "geekroom",
  "/projects": "work",
  "/work": "work",
  "/connect": "contact",
  "/contacts": "contact",
  "/contact": "contact",
};

/** True on any route that renders the home page. */
export const isHomePath = (pathname) => pathname === "/" || pathname in SECTION_ROUTES;

/** Smoothly scroll to a home page section, accounting for the floating nav. */
export function scrollToSection(id, behavior = "smooth") {
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: reduce ? "auto" : behavior });
}
