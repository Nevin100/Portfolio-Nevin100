/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CheckCircle } from "@phosphor-icons/react";

import Section from "./ui/Section";
import TiltCard from "./ui/TiltCard";
import { EASE, staggerChild, staggerParent } from "../lib/motion";
import { ENGINEERING } from "../data/experience";

const pad = (n) => String(n).padStart(2, "0");
const VIEW = { once: true, margin: "0px 0px -15% 0px" };

/** One job: a sticky label on the left, the work on the right. */
function Job({ job, i }) {
  const reduce = useReducedMotion();
  return (
    <li className="relative grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <motion.div
          initial={{ opacity: 0, x: reduce ? 0 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEW}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex items-center gap-4 lg:block"
        >
          <span className="figure block text-base-content/15">{pad(i + 1)}</span>
          <div className="lg:mt-4">
            <p className="caption-5 font-mono uppercase tracking-widest text-primary">{job.period}</p>
            <p className="title-2 mt-1 text-base-content">{job.org}</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEW}
        transition={{ duration: 0.9, ease: EASE }}
        style={{ originY: 0 }}
      >
        <TiltCard max={3} as="article" className="surface flex flex-col gap-6 p-6 transition-colors duration-500 hover:border-primary/40 lg:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-base-content text-base-100">
                <span className="title-2">{job.org[0]}</span>
              </span>
              <div>
                <h3 className="shout text-base-content">{job.org}</h3>
                <p className="title-4 mt-2 text-primary">{job.role}</p>
              </div>
            </div>
            <span className="hud-label flex items-center gap-2 rounded-md border px-2 py-1 hairline">
              <Briefcase size={12} />
              Production
            </span>
          </div>

          <p className="body-3 max-w-2xl text-base-content/70" style={{ transform: "translateZ(16px)" }}>{job.summary}</p>

          <motion.ol variants={staggerParent(0.08)} initial="hidden" whileInView="show" viewport={VIEW} className="grid gap-3 sm:grid-cols-2">
            {job.points.map((p, k) => (
              <motion.li
                key={p}
                variants={staggerChild(reduce, 16)}
                className="flex gap-3 rounded-xl border bg-base-100 p-4 transition-transform duration-500 hover:-translate-y-0.5 hairline"
              >
                <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-primary" />
                <span className="body-6 text-base-content/80">
                  <span className="caption-5 mr-2 font-mono text-base-content/40">{pad(k + 1)}</span>
                  {p}
                </span>
              </motion.li>
            ))}
          </motion.ol>

          <ul className="flex flex-wrap gap-1 border-t pt-6 hairline">
            {job.tech.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        </TiltCard>
      </motion.div>
    </li>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      id="experience"
      strong="Shipping"
      light="with teams"
      index={4}
      shape="cube"
      intro="Two internships where I owned the product end to end, against live users, payments and production data."
    >
      <div ref={ref} className="relative">
        {/* Progress rail: fills as you read down the jobs. */}
        <span aria-hidden="true" className="absolute -left-4 bottom-0 top-0 hidden w-px bg-[var(--line)] xl:block" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : fill, originY: 0 }}
          className="absolute -left-4 bottom-0 top-0 hidden w-px bg-primary xl:block"
        />
        <ol className="flex flex-col gap-16 lg:gap-24">
          {ENGINEERING.map((job, i) => (
            <Job key={job.org} job={job} i={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
