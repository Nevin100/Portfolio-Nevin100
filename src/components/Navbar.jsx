/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  ChartLineUp,
  Code,
  Crown,
  EnvelopeSimple,
  FileText,
  House,
  Question,
  Stack,
  UserCircle,
  UsersThree,
} from "@phosphor-icons/react";

import ThemeSwitcher from "./ThemeSwitcher";
import useActiveSection from "../store/useActiveSection";
import { NAV_ITEMS, RESUME_URL, isHomePath, scrollToSection } from "../lib/site";
import { EASE } from "../lib/motion";

// Menu toggle: two lines that rotate into an X instead of swapping icons (B7).
function MenuIcon({ open }) {
  const t = { duration: 0.5, ease: EASE };
  return (
    <span className="relative block h-4 w-4" aria-hidden>
      <motion.span
        className="absolute left-0 top-1 block h-0.5 w-4 rounded-full bg-current"
        animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={t}
      />
      <motion.span
        className="absolute left-0 top-3 block h-0.5 w-4 rounded-full bg-current"
        animate={open ? { y: -3, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={t}
      />
    </span>
  );
}

// Desktop: a floating vertical rail on the left edge. Icons only, with a label
// that slides out on hover or focus. The active pill glides between items.
const RAIL = [
  { id: "top", label: "Home", path: "/", Icon: House },
  { id: "about", label: "About", path: "/about", Icon: UserCircle },
  { id: "work", label: "Work", path: "/work", Icon: Code },
  { id: "experience", label: "Experience", path: "/experience", Icon: Briefcase },
  { id: "leadership", label: "Leadership", path: "/leadership", Icon: Crown },
  { id: "geekroom", label: "Geek Room", path: "/geekroom", Icon: UsersThree },
  { id: "growth", label: "Growth", path: "/growth", Icon: ChartLineUp },
  { id: "stack", label: "Stack", path: "/stack", Icon: Stack },
  { id: "faq", label: "FAQ", path: "/faq", Icon: Question },
  { id: "contact", label: "Contact", path: "/contact", Icon: EnvelopeSimple },
];

/** The glass shell behind both nav shapes. Its shared layoutId does the morph. */
function NavShell({ radius }) {
  return (
    <motion.div
      layoutId="nav-shell"
      aria-hidden="true"
      className="absolute inset-0 -z-10 border bg-base-200/80 shadow-lift backdrop-blur-xl hairline"
      style={{ borderRadius: radius }}
      transition={{ duration: 0.7, ease: EASE }}
    />
  );
}

/** Wide screens, on any home route (/ or /work and friends), once the run is behind you. */
function useRailMode(active, pathname) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1320px)");
    const set = () => setWide(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return wide && isHomePath(pathname) && active !== "top";
}

function RailTip({ children }) {
  return (
    <span
      role="tooltip"
      className="caption-1 pointer-events-none absolute left-full top-1/2 ml-3 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-lg border bg-base-200 px-2 py-1 text-base-content opacity-0 shadow-lift transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 hairline"
    >
      {children}
    </span>
  );
}

function NavRail({ active, go }) {
  const reduce = useReducedMotion();
  const current = RAIL.some((r) => r.id === active) ? active : active === "community" ? "stack" : "top";
  return (
    // The wrapper centres the rail. The shell behind it shares a layoutId with
    // the top bar's shell, so the bar glides and reshapes into the rail.
    <div className="pointer-events-none fixed inset-y-0 left-3 z-[100] flex items-center">
    <nav aria-label="Sections" className="pointer-events-auto relative isolate flex flex-col items-center gap-1 p-1">
      <NavShell radius={24} />
      <motion.ul
        className="flex flex-col gap-1"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } } }}
      >
        {RAIL.map(({ id, label, path, Icon }) => {
          const on = current === id;
          return (
            <motion.li
              key={id}
              className="relative"
              variants={{
                hidden: { opacity: 0, x: reduce ? 0 : -8 },
                show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
              }}
            >
              {on && (
                <motion.span
                  layoutId="rail-active"
                  className="absolute inset-0 rounded-full bg-primary shadow-ember"
                  transition={{ duration: 0.5, ease: EASE }}
                />
              )}
              <a
                href={path}
                onClick={(e) => go(e, { id, path })}
                aria-label={label}
                aria-current={on ? "true" : undefined}
                className={`group relative grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 ${
                  on ? "text-primary-content" : "text-base-content/60 hover:bg-base-300 hover:text-base-content"
                }`}
              >
                <Icon size={18} weight={on ? "fill" : "regular"} />
                <RailTip>{label}</RailTip>
              </a>
            </motion.li>
          );
        })}
      </motion.ul>
      <span className="my-1 h-px w-6 bg-[var(--line-strong)]" aria-hidden />
      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Resume"
        className="group relative grid h-10 w-10 place-items-center rounded-full text-base-content/60 transition-colors duration-300 hover:bg-base-300 hover:text-base-content"
      >
        <FileText size={18} />
        <RailTip>Resume</RailTip>
      </a>
      <ThemeSwitcher className="rounded-full" />
    </nav>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection((s) => s.active);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  // Lock page scroll while the full height mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e, item) => {
    e.preventDefault();
    setOpen(false);
    if (pathname !== item.path) navigate(item.path);
    // Home also scrolls on route change; this covers clicking the current route again.
    requestAnimationFrame(() => scrollToSection(item.id));
  };
  const contact = NAV_ITEMS.find((n) => n.id === "contact");
  const railMode = useRailMode(active, pathname);

  // Links arrive 60ms apart, total sequence capped at 400ms (B7).
  const step = Math.min(0.06, 0.4 / NAV_ITEMS.length);

  return (
    <LayoutGroup id="site-nav">
    {railMode ? (
      <NavRail active={active} go={go} />
    ) : (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4">
      <nav aria-label="Main" className="pointer-events-auto relative isolate flex items-center gap-2 p-2">
        <NavShell radius={16} />
        <Link
          to="/"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            if (pathname !== "/") navigate("/");
            requestAnimationFrame(() => scrollToSection("top"));
          }}
          className="flex items-center gap-2 rounded-xl px-2 py-1"
          aria-label="Nevin Bali, back to top"
        >
          <span className="caption-3 grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-primary-content">
            NB
          </span>
          <span className="title-4 hidden text-base-content sm:inline">Nevin Bali</span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.path}
                  onClick={(e) => go(e, item)}
                  aria-current={isActive ? "true" : undefined}
                  className={`title-4 relative z-10 block rounded-xl px-3 py-2 transition-colors duration-300 ${
                    isActive ? "text-base-content" : "text-base-content/60 hover:text-base-content"
                  }`}
                >
                  {item.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl bg-base-300"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <span className="mx-1 hidden h-6 w-px bg-[var(--line)] lg:block" aria-hidden />

        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="button-sm hidden items-center gap-1 rounded-xl px-3 py-2 text-base-content/70 transition-colors duration-300 hover:text-base-content sm:inline-flex"
        >
          Resume
          <ArrowUpRight size={14} weight="bold" />
        </a>

        <ThemeSwitcher />

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-xl text-base-content transition-transform duration-300 hover:bg-base-300 active:scale-[0.98] lg:hidden"
        >
          <MenuIcon open={open} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="pointer-events-auto fixed inset-0 -z-10 flex flex-col bg-base-100/90 px-6 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: step } } }}
              className="flex flex-col gap-2"
            >
              {NAV_ITEMS.map((item) => (
                <motion.li
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, y: reduce ? 0 : 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                >
                  <a
                    href={item.path}
                    onClick={(e) => go(e, item)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`heading-4 flex items-center justify-between rounded-2xl px-4 py-3 transition-colors duration-300 ${
                      active === item.id ? "bg-base-300 text-base-content" : "text-base-content/70"
                    }`}
                  >
                    {item.label}
                    {active === item.id && <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />}
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-auto flex flex-col gap-3">
              <a href="/contact" onClick={(e) => go(e, contact)} className="btn-primary-ember w-full">
                Start a conversation
              </a>
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-ember w-full">
                Resume
                <ArrowUpRight size={16} weight="bold" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    )}
    </LayoutGroup>
  );
}
