/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Globe, UsersThree } from "@phosphor-icons/react";

import Section from "./ui/Section";
import TiltCard from "./ui/TiltCard";
import CountUp from "./ui/CountUp";
import { EASE, Reveal, staggerChild, staggerParent } from "../lib/motion";
import { LEADERSHIP } from "../data/experience";
import { GEEKROOM_URL, ROLE } from "../data/geekroom";

const pad = (n) => String(n).padStart(2, "0");

/** The role card: title, what I own, and the numbers behind it. */
function RoleCard() {
  const reduce = useReducedMotion();
  return (
    <TiltCard max={4} as="article" className="surface relative flex h-full flex-col gap-8 overflow-hidden p-6 shadow-ember lg:p-10">
      <div className="flex items-center justify-between gap-4">
        <span className="hud-label flex items-center gap-2 text-primary">
          <span className="relative flex h-2 w-2">
            {!reduce && <motion.span className="absolute inset-0 rounded-full bg-primary" animate={{ scale: [1, 2.4], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: EASE }} />}
            <span className="relative h-2 w-2 rounded-full bg-primary" />
          </span>
          Current role
        </span>
        <span className="hud-label">Sep 2026 to now</span>
      </div>

      <div style={{ transform: "translateZ(24px)" }}>
        <p className="caption-4 font-mono uppercase tracking-widest text-base-content/50">Geek Room · global team</p>
        <h3 className="shout mt-3 text-base-content">Growth and operations lead</h3>
        <p className="body-6 mt-4 max-w-xl text-base-content/60">{ROLE.body}</p>
      </div>

      <div>
        <p className="hud-label mb-3">What I own</p>
        <motion.ul variants={staggerParent(0.05)} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap gap-2">
          {ROLE.owns.map((o) => (
            <motion.li key={o} variants={staggerChild(reduce, 8)} className="chip">
              {o}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <dl className="mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-[var(--line)] hairline sm:grid-cols-4">
        {ROLE.numbers.map((n) => (
          <div key={n.label} className="flex flex-col-reverse bg-base-200 p-4">
            <dt className="caption-5 mt-1 text-base-content/50">{n.label}</dt>
            <dd>
              <CountUp value={n.value} className="heading-4 metric block text-base-content" />
            </dd>
          </div>
        ))}
      </dl>
    </TiltCard>
  );
}

/** The climb: newest role on top, a rail that fills as you scroll down it. */
function Climb({ org }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const total = org.roles.length;

  return (
    <div className="surface flex h-full flex-col gap-6 p-6 lg:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="title-1 text-base-content">{org.org}</h3>
          <p className="caption-2 mt-1 text-base-content/50">{org.note}</p>
        </div>
        <span className="hud-label">{pad(total)} roles</span>
      </div>
      <ol ref={ref} className="relative flex flex-col gap-6 pl-8">
        <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-[var(--line-strong)]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : fill, originY: 0 }}
          className="absolute bottom-2 left-[5px] top-2 w-px bg-primary"
        />
        {org.roles.map((r, i) => (
          <motion.li
            key={r.role}
            className="relative"
            initial={{ opacity: 0, x: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
          >
            <span
              aria-hidden="true"
              className={`absolute -left-8 top-1 h-3 w-3 rounded-full border-2 ${
                r.current ? "border-primary bg-primary shadow-ember" : "border-[var(--line-strong)] bg-base-200"
              }`}
            />
            <p className="caption-5 font-mono uppercase tracking-widest text-base-content/40">
              Level {pad(total - i)} · {r.period}
            </p>
            <p className={`mt-1 ${r.current ? "title-2 text-base-content" : "title-3 text-base-content/70"}`}>{r.role}</p>
          </motion.li>
        ))}
      </ol>
      <p className="body-6 mt-auto text-base-content/60">{org.summary}</p>
    </div>
  );
}

export default function Leadership() {
  const [geekroom, gdgoc] = LEADERSHIP;
  return (
    <Section
      id="leadership"
      strong="Global"
      light="operations lead"
      index={5}
      shape="globe"
      eyebrow="Leadership and growth"
      intro="From building one community website to running growth and operations for 150K+ builders across 60+ countries. Here is the climb, and what the job is now."
      action={
        <a href={GEEKROOM_URL} target="_blank" rel="noopener noreferrer" className="btn-hud">
          <Globe size={12} weight="bold" />
          geekroom.co.in
          <ArrowUpRight size={12} weight="bold" />
        </a>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="min-w-0">
          <RoleCard />
        </Reveal>
        <Reveal delay={0.08} className="min-w-0">
          <Climb org={geekroom} />
        </Reveal>
      </div>

      {gdgoc && (
        <Reveal className="mt-6">
          <div className="surface flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border text-base-content" style={{ borderColor: "var(--line-strong)" }}>
                <UsersThree size={22} />
              </span>
              <div>
                <h3 className="title-1 text-base-content">{gdgoc.org}</h3>
                <p className="caption-2 mt-1 text-base-content/50">{gdgoc.note}</p>
                <p className="body-6 mt-3 max-w-xl text-base-content/60">{gdgoc.summary}</p>
              </div>
            </div>
            <ol className="flex shrink-0 flex-col gap-3 lg:items-end">
              {gdgoc.roles.map((r) => (
                <li key={r.role} className="lg:text-right">
                  <p className="title-3 text-base-content">{r.role}</p>
                  <p className="caption-5 font-mono text-base-content/40">{r.period}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
