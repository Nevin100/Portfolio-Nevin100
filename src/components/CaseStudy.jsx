import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";

import Section from "./ui/Section";
import TiltCard from "./ui/TiltCard";
import CountUp from "./ui/CountUp";
import { Reveal, staggerChild, staggerParent } from "../lib/motion";
import { CASE_STUDY as cs } from "../data/projects";

export default function CaseStudy() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="case-study"
      strong="Case study"
      light="DevDocAI"
      index={2}
      stack
      shape="octa"
      eyebrow={cs.tagline}
      intro={cs.summary}
    >
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <motion.ol
            variants={staggerParent(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="flex flex-col gap-6"
          >
            {cs.steps.map((step, i) => (
              <motion.li key={step.title} variants={staggerChild(reduce)} className="flex gap-4">
                <span className="caption-3 grid h-8 w-8 shrink-0 place-items-center rounded-lg border bg-base-200 font-mono text-primary hairline">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="title-2 text-base-content">{step.title}</h3>
                  <p className="body-6 mt-1 text-base-content/60">{step.body}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {cs.facts.map((f) => (
              <div key={f.label} className="surface p-4">
                <CountUp value={f.value} className="heading-6 metric block text-signal" />
                <p className="caption-5 mt-1 text-base-content/60">{f.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            <a href={cs.link} target="_blank" rel="noopener noreferrer" className="btn-primary-ember">
              Open DevDocAI
              <ArrowUpRight size={16} weight="bold" />
            </a>
            <a href={cs.github} target="_blank" rel="noopener noreferrer" className="btn-ghost-ember">
              <GithubLogo size={18} />
              Read the code
            </a>
            <a href={cs.series} target="_blank" rel="noopener noreferrer" className="btn-ghost-ember">
              Read the build series
              <ArrowUpRight size={16} weight="bold" />
            </a>
          </Reveal>
        </div>

        <Reveal className="lg:sticky lg:top-28">
          <TiltCard max={7} className="surface p-2 shadow-ember-lg">
            <div className="flex items-center gap-2 px-2 pb-2 pt-1" aria-hidden>
              <span className="h-2 w-2 rounded-full bg-base-content/20" />
              <span className="h-2 w-2 rounded-full bg-base-content/20" />
              <span className="h-2 w-2 rounded-full bg-base-content/20" />
              <span className="caption-5 ml-2 truncate font-mono text-base-content/40">devdocai.nevinbali.me</span>
            </div>
            <img
              src={cs.image}
              alt="DevDocAI dashboard showing generated documentation for a repository"
              loading="lazy" decoding="async"
              className="w-full rounded-lg object-cover"
              style={{ transform: "translateZ(32px)" }}
            />
          </TiltCard>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="DevDocAI stack">
            {cs.tech.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
