/* eslint-disable react/prop-types */
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Trophy, Lightning, CalendarCheck } from "@phosphor-icons/react";

import Section from "./ui/Section";
import CountUp from "./ui/CountUp";
import NumberBars from "./ui/NumberBars";
import SplitTitle from "./ui/SplitTitle";
import GeekRoomLogo from "./ui/GeekRoomLogo";
import { EASE, Reveal, staggerChild, staggerParent } from "../lib/motion";
import { eventBySlug } from "../data/events";
import useThemeStore, { THEMES } from "../store/useThemeStore";
import { EVENTS, FINALES, GEEKROOM_URL, HEADLINE, QUARTER, QUARTER_EVENTS, TOTALS } from "../data/geekroom";

const LaserFlow = lazy(() => import("./fx/LaserFlow.jsx"));

// The beam needs WebGL2; without it the card simply sits on its own.
function useWebgl2() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    try {
      setOk(Boolean(document.createElement("canvas").getContext("webgl2")));
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
}

/** One quarter where four events ran at once. */
function QuarterBand() {
  return (
    <div className="surface grid gap-8 p-6 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:p-10">
      <div>
        <p className="hud-label flex items-center gap-2 text-primary">
          <CalendarCheck size={14} />
          Quarter in review
        </p>
        <h3 className="shout mt-4 text-base-content">Four events, one quarter</h3>
        <p className="body-6 mt-3 text-base-content/60">Fourteen partner programs ran in the same quarter, on one playbook refined over 80+ events.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {QUARTER_EVENTS.map((e) => (
            <li key={e} className="chip">{e}</li>
          ))}
        </ul>
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-[var(--line)] hairline">
        {QUARTER.map((q) => (
          <div key={q.label} className="flex flex-col-reverse bg-base-100 p-5 lg:p-6">
            <dt className="caption-2 mt-2 text-base-content/60">{q.label}</dt>
            <dd>
              <CountUp value={q.value} className="heading-3 metric block text-base-content" />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Event ticket: money or the headline number up top, traction below the tear line. */
function EventImage({ ev, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-base-300 ${className}`}>
      {/* Settles from a slight zoom as it scrolls in; the hover zoom sits on the inner image. */}
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.12, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <img
          src={ev.image}
          alt={`${ev.name} event banner`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${ev.fit === "cover" ? "object-cover" : "object-contain"}`}
        />
      </motion.div>
    </div>
  );
}

function Ticket({ e }) {
  const big = e.size === "lg";
  const ev = eventBySlug(e.slug);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-base-200 transition-transform duration-500 hover:-translate-y-1 hairline">
      {ev && (
        <div className="relative">
          <EventImage ev={ev} className={`border-b hairline ${big ? "aspect-[16/9]" : "aspect-[4/3]"}`} />
          <span className="hud-label absolute left-3 top-3 rounded-md bg-base-100/85 px-2 py-1 text-base-content/80 backdrop-blur-md">
            {ev.date} · {ev.city}
          </span>
        </div>
      )}
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="caption-5 font-mono uppercase tracking-widest text-base-content/40">{e.format}</p>
          <a
            href={e.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${e.name} event page on geekroom.co.in`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-base-content/70 transition-colors duration-300 hover:bg-primary hover:text-primary-content hairline"
          >
            <ArrowUpRight size={14} weight="bold" />
          </a>
        </div>
        <h3 className={`${big ? "heading-5" : "title-1"} text-base-content`}>{e.name}</h3>
        <div>
          <CountUp
            value={e.lead.value}
            className={`${big ? "figure" : "heading-2"} block text-primary transition-transform duration-500 group-hover:translate-x-1`}
          />
          <p className="caption-4 mt-2 font-mono uppercase tracking-widest text-base-content/50">{e.lead.label}</p>
        </div>
      </div>

      {/* Tear line with two punched notches. */}
      <div aria-hidden="true" className="relative mx-6 border-t border-dashed" style={{ borderColor: "var(--line-strong)" }}>
        <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full border bg-base-100 hairline" />
        <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full border bg-base-100 hairline" />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <dl className={`grid gap-4 ${e.stats.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
          {e.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="caption-5 mt-1 text-base-content/50">{s.label}</dt>
              <dd>
                <CountUp value={s.value} className="title-1 metric block text-base-content" />
              </dd>
            </div>
          ))}
        </dl>
        {e.note && <p className="body-6 text-base-content/60">{e.note}</p>}
        <ul className="flex flex-wrap gap-1">
          {e.partners.map((p) => (
            <li key={p} className="chip">{p}</li>
          ))}
        </ul>
        {e.role && (
          <p className="caption-4 mt-auto flex items-center gap-2 border-t pt-4 text-primary hairline">
            <Lightning size={14} weight="fill" />
            {e.role}
          </p>
        )}
      </div>
    </article>
  );
}

export default function GeekRoom() {
  const reduce = useReducedMotion();
  const theme = useThemeStore((s) => s.theme);
  const dark = theme === THEMES.dark;
  const webgl = useWebgl2();
  const cardRef = useRef(null);
  const beam = webgl && !reduce;
  const flagships = EVENTS.filter((e) => e.size === "lg");
  const rest = EVENTS.filter((e) => e.size !== "lg");

  return (
    <Section
      id="geekroom"
      strong="Geek Room"
      light="150K+ builders"
      index={6}
      stack
      shape="torus"
      intro="Geek Room started as a WhatsApp group for MSIT students. Today it runs hackathons, hiring challenges and global build challenges, with finales at Microsoft, Paytm and Mastercard."
      action={
        <a href={GEEKROOM_URL} target="_blank" rel="noopener noreferrer" className="btn-hud">
          Visit geekroom.co.in
          <ArrowUpRight size={12} weight="bold" />
        </a>
      }
    >
      {/* The beam falls from above and pours over the headline card. */}
      <div className={`relative ${beam ? "pt-40 lg:pt-56" : ""}`}>
        {beam && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-16 bottom-0 z-0">
            <Suspense fallback={null}>
              <LaserFlow
                surfaceRef={cardRef}
                beamPosition={0.72}
                color={dark ? "#FF7A3D" : "#E8551A"}
                theme={dark ? "dark" : "light"}
                intensity={dark ? 1.6 : 1.2}
                fog={0.15}
                dust={1.2}
                speed={1}
              />
            </Suspense>
          </div>
        )}

        <Reveal className="relative z-10">
          <div ref={cardRef} className="rounded-2xl border bg-base-100 p-6 hairline lg:p-10">
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="flex flex-wrap items-center gap-4">
                <GeekRoomLogo className="h-8 w-auto" />
                <span className="hud-label text-primary">Live community</span>
              </span>
              <span className="hud-label hidden sm:block">Bars use a log scale</span>
            </div>
            <NumberBars rows={[HEADLINE, ...TOTALS]} />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <QuarterBand />
      </Reveal>

      <div className="mb-10 mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitTitle as="h3" strong="Flagship" light="events" />
          <Reveal>
            <p className="body-6 flex items-center gap-2 text-base-content/60">
              <Trophy size={18} className="text-primary" />
              Finales at {FINALES.join(", ")}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <p className="body-3 mt-6 max-w-2xl text-base-content/60">
            Events I led or helped run as part of the core team: <span className="text-base-content">lead organizer</span> on the Global AI
            Hackathon, <span className="text-base-content">lead organizer and mentor</span> on Code Cubicle 6.0, and{" "}
            <span className="text-base-content">organizer</span> on Code Kshetra 2.0, Infer-a-thon and Pears.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {flagships.map((e, i) => (
          <Reveal key={e.name} delay={i * 0.08} className="min-w-0">
            <Ticket e={e} />
          </Reveal>
        ))}
      </div>

      <motion.ul
        variants={staggerParent(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {rest.map((e) => (
          <motion.li key={e.name} variants={staggerChild(reduce)} className="min-w-0">
            <Ticket e={e} />
          </motion.li>
        ))}
      </motion.ul>

      <Reveal className="mt-12 flex justify-center">
        <a href="https://www.geekroom.co.in/event" target="_blank" rel="noopener noreferrer" className="btn-ghost-ember">
          See every Geek Room event
          <ArrowUpRight size={16} weight="bold" />
        </a>
      </Reveal>
    </Section>
  );
}

