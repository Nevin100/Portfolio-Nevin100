/* eslint-disable react/prop-types */
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";

import { STATIONS, LAST } from "../../data/run";
import { EASE } from "../../lib/motion";
import { RESUME_URL, scrollToSection } from "../../lib/site";
import useThemeStore, { THEMES } from "../../store/useThemeStore";
import RunStatic from "./RunStatic";

const RunScene = lazy(() => import("./RunScene.jsx"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const pad = (n) => String(n).padStart(2, "0");

/* ---------- Run panel: a live trace, styled like a departure board ---------- */

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
}

function RunPanel({ station, progress }) {
  const time = useClock();
  const pct = useTransform(progress, (v) => `${String(Math.round(v * 100)).padStart(3, "0")}%`);
  const done = station === LAST;
  const s = STATIONS[station];

  return (
    <div className="pointer-events-auto absolute right-6 top-24 hidden w-80 rounded-lg border bg-base-100/60 p-4 font-mono backdrop-blur-md hairline lg:right-16 lg:block">
      <div className="flex items-center justify-between border-b pb-3 hairline">
        <span className="caption-3 tracking-widest text-base-content/70">RUN NB·27</span>
        <span className="caption-5 rounded border px-2 py-0.5 tracking-widest text-base-content/60 hairline">LANGGRAPH</span>
        <span className="title-3 tabular-nums text-primary">{time}</span>
      </div>
      <div className="grid grid-cols-[auto_1fr_auto] items-end gap-x-4 pt-3">
        <span className="hud-label">Step</span>
        <span className="hud-label">Node</span>
        <span className="hud-label text-right">Trace</span>
        <span className="title-1 tabular-nums text-base-content">
          {pad(station + 1)}/{pad(STATIONS.length)}
        </span>
        <AnimatePresence mode="wait">
          <motion.span
            key={s.node}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="title-1 uppercase tracking-widest text-base-content"
          >
            {s.node}
          </motion.span>
        </AnimatePresence>
        <motion.span className="title-1 text-right tabular-nums text-base-content/70">{pct}</motion.span>
      </div>
      <div className="mt-3 flex items-center justify-between border-t pt-3 hairline">
        <span className={`caption-3 flex items-center gap-2 tracking-widest ${done ? "text-success" : "text-primary"}`}>
          <span className={`h-2 w-2 rounded-full ${done ? "bg-success" : "animate-pulse bg-primary motion-reduce:animate-none"}`} />
          {done ? "COMPLETE" : "RUNNING"}
        </span>
        <span className="caption-5 tracking-widest text-base-content/40">NEW DELHI · IST</span>
      </div>
    </div>
  );
}

/* ---------- Chapter overlay ---------- */

function Chapter({ s, index }) {
  const isFirst = index === 0;
  const Heading = "h2";
  return (
    <div className="w-full max-w-3xl rounded-xl xl:max-w-4xl border bg-base-100/75 p-6 backdrop-blur-md hairline lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <p className="eyebrow mb-4 flex items-center gap-3 sm:mb-6">
        <span>{pad(index + 1)}</span>
        <span className="h-px w-8 bg-primary/60" aria-hidden />
        <span>{s.node}</span>
        <span className="text-base-content/40">· {s.label}</span>
      </p>
      <Heading className={`display-1 pb-2 ${isFirst ? "hero-gradient" : "text-base-content"}`}>
        {s.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </Heading>
      <p className="body-6 mt-4 max-w-xl text-base-content/70 sm:body-3 sm:mt-6 lg:text-lg">{s.body}</p>

      {s.chips && (
        <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
          {s.chips.map((c) => (
            <li key={c} className="caption-4 rounded-md border bg-base-100/50 px-2 py-1 font-mono uppercase tracking-wider text-base-content/70 hairline">
              {c}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
        {s.primary && (
          <button type="button" onClick={() => scrollToSection(s.primary.target)} className="btn-primary-ember group">
            {s.primary.label}
            <ArrowRight size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        )}
        {s.resume && (
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-hud">
            Read my resume
            <ArrowUpRight size={14} weight="bold" />
          </a>
        )}
        {s.stepOff && (
          <button type="button" onClick={() => scrollToSection(s.stepOff.target)} className="btn-hud">
            Step off · {s.stepOff.label}
            <ArrowRight size={14} weight="bold" />
          </button>
        )}
      </div>

      {s.hint && (
        <p className="hud-label mt-10 hidden items-center gap-2 lg:flex">
          {s.hint}
          <ArrowDown size={12} weight="bold" className="animate-bounce motion-reduce:animate-none" />
        </p>
      )}
    </div>
  );
}

/* ---------- Bottom trace timeline ---------- */

function Timeline({ station, progress, onJump }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <nav aria-label="Run stations" className="pointer-events-auto absolute inset-x-4 bottom-4 lg:inset-x-16 lg:bottom-6">
      <div className="relative">
        <div className="absolute left-2 right-2 top-2 h-px bg-[var(--line-strong)]" aria-hidden />
        <motion.div
          className="absolute left-2 right-2 top-2 h-px origin-left bg-primary"
          style={{ scaleX: fill }}
          aria-hidden
        />
        <ol className="relative flex justify-between">
          {STATIONS.map((s, i) => {
            const reached = i <= station;
            const current = i === station;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onJump(i)}
                  aria-label={`Go to station ${i + 1}: ${s.node}`}
                  aria-current={current ? "step" : undefined}
                  className="group flex flex-col items-center gap-2 rounded-md px-1"
                >
                  <span
                    className={`grid h-4 w-4 place-items-center rounded-full border bg-base-100 transition-transform duration-300 group-hover:scale-125 ${
                      reached ? "border-primary" : "border-[var(--line-strong)]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-opacity duration-300 ${current ? "bg-primary opacity-100" : reached ? "bg-primary opacity-50" : "opacity-0"}`}
                    />
                  </span>
                  <span
                    className={`caption-5 font-mono uppercase tracking-widest transition-colors duration-300 ${
                      current ? "text-base-content" : "hidden text-base-content/40 group-hover:text-base-content/70 sm:inline"
                    }`}
                  >
                    {pad(i + 1)} {s.node}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

/* ---------- The run ---------- */

export default function Run() {
  const ref = useRef(null);
  const stage = useRef(null);
  const reduce = useReducedMotion();
  const dark = useThemeStore((s) => s.theme) === THEMES.dark;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const [station, setStation] = useState(0);
  const [mode, setMode] = useState("pending"); // pending | scene | static
  const [sceneReady, setSceneReady] = useState(false);
  const [active, setActive] = useState(true);
  const [compact, setCompact] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(LAST, Math.max(0, Math.round(v * LAST)));
    setStation((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    setMode(reduce || !hasWebGL() ? "static" : "scene");
    setCompact(window.innerWidth < 768);
  }, [reduce]);

  // Mount the 3D scene once the browser is idle, so text paints first.
  useEffect(() => {
    if (mode !== "scene") return;
    const id = window.requestIdleCallback
      ? window.requestIdleCallback(() => setSceneReady(true), { timeout: 700 })
      : window.setTimeout(() => setSceneReady(true), 250);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : window.clearTimeout(id));
  }, [mode]);

  // Only render frames while the run is on screen.
  useEffect(() => {
    if (!stage.current) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(stage.current);
    return () => io.disconnect();
  }, [mode]);

  const jumpTo = (i) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (distance * i) / LAST, behavior: "smooth" });
  };

  if (mode === "static") return <RunStatic />;

  return (
    <section id="top" ref={ref} aria-label="The run: my work as one pipeline" className="relative h-[700svh]">
      <div ref={stage} className="sticky top-0 h-[100svh] overflow-hidden bg-base-100">
        {sceneReady && (
          <Suspense fallback={null}>
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE }}
              aria-hidden
            >
              <RunScene progress={scrollYProgress} active={active} dark={dark} compact={compact} />
            </motion.div>
          </Suspense>
        )}

        <RunPanel station={station} progress={scrollYProgress} />

        <div className="pointer-events-none absolute inset-0 flex items-end px-4 pb-24 pt-24 sm:px-6 lg:items-center lg:px-16 lg:pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={station}
              className="pointer-events-auto w-full"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <Chapter s={STATIONS[station]} index={station} />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("manifesto")}
          className="btn-hud pointer-events-auto absolute right-4 top-20 sm:right-6 lg:bottom-28 lg:right-16 lg:top-auto"
        >
          Skip the run
          <ArrowDown size={14} weight="bold" />
        </button>

        <Timeline station={station} progress={scrollYProgress} onJump={jumpTo} />
      </div>

      {/* Every chapter as plain text, for screen readers and search engines. */}
      <div className="sr-only">
        <h1>Nevin Bali, AI engineer and full stack developer</h1>
        <ol>
        {STATIONS.map((s, i) => (
          <li key={s.id}>
            {pad(i + 1)} {s.node}: {s.lines.join(" ")} {s.body}
          </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
