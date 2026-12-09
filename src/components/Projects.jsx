/* eslint-disable react/prop-types */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, GithubLogo } from "@phosphor-icons/react";

import Section from "./ui/Section";
import CountUp from "./ui/CountUp";
import { PROJECTS } from "../data/projects";
import { SOCIALS } from "../lib/site";

const N = PROJECTS.length;
// Layout effect in the browser, plain effect in the build time prerender.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const pad = (n) => String(n).padStart(2, "0");

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="button-sm inline-flex items-center gap-1 rounded-lg bg-base-content px-3 py-2 text-base-100 transition-colors duration-300 hover:bg-primary hover:text-primary-content active:scale-[0.98]"
        >
          {project.link.includes("npmjs") ? "View on npm" : "Live site"}
          <ArrowUpRight size={14} weight="bold" />
        </a>
      ) : (
        <span className="button-sm cursor-not-allowed rounded-lg border border-dashed px-3 py-2 text-base-content/40 hairline">
          Not deployed
        </span>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} source code on GitHub`}
          className="button-sm inline-flex items-center gap-1 rounded-lg px-3 py-2 text-base-content/60 transition-colors duration-300 hover:text-base-content"
        >
          <GithubLogo size={16} />
          Code
        </a>
      )}
    </div>
  );
}

/** One project. `style` carries the scroll driven 3D turn when travelling. */
function Card({ project, i, style }) {
  const shown = project.tech.slice(0, 4);
  const more = project.tech.length - shown.length;
  return (
    <motion.article
      style={style}
      className="surface group flex w-[85vw] shrink-0 flex-col p-2 sm:w-[30rem] lg:w-[34rem]"
    >
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={project.image}
          alt={`${project.name} screenshot`}
          loading="lazy" decoding="async"
          className="h-[min(19rem,34svh)] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <span className="hud-label absolute left-3 top-3 rounded-md bg-base-100/80 px-2 py-1 text-base-content/80 backdrop-blur-md">
          {pad(i + 1)} / {pad(N)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="heading-5 text-base-content">{project.name}</h3>
          <span className="caption-4 shrink-0 font-mono uppercase tracking-widest text-primary">{project.kind.join(" · ")}</span>
        </div>
        <p className="body-6 line-clamp-3 text-base-content/60 [@media(max-height:640px)]:hidden">{project.description}</p>
        {project.note && <p className="caption-2 text-base-content/40">{project.note}</p>}
        {project.metric && (
          <p className="flex items-baseline gap-2">
            <CountUp value={project.metric.value} className="title-1 metric text-base-content" />
            <span className="caption-2 text-base-content/50">{project.metric.label}</span>
          </p>
        )}
        <ul className="flex flex-wrap gap-1">
          {shown.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
          {more > 0 && <li className="chip">+{more}</li>}
        </ul>
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
}

/** A card that turns toward you as it reaches the middle of the travel. */
function TravelCard({ project, i, progress }) {
  const c = N === 1 ? 0.5 : i / (N - 1);
  const w = 1.6 / N;
  const rotateY = useTransform(progress, [c - w, c, c + w], [16, 0, -16]);
  const scale = useTransform(progress, [c - w, c, c + w], [0.92, 1, 0.92]);
  const opacity = useTransform(progress, [c - w * 1.5, c, c + w * 1.5], [0.45, 1, 0.45]);
  return <Card project={project} i={i} style={{ rotateY, scale, opacity, transformPerspective: 1400 }} />;
}

/** Pinned stage: scrolling down moves the row of projects sideways. */
function Travel() {
  const wrap = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(progress, (p) => -p * distance);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(N - 1, Math.max(0, Math.round(p * (N - 1)))));
  });

  return (
    <div ref={wrap} style={{ height: `calc(100svh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-6 overflow-hidden pt-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <p className="hud-label truncate" aria-live="polite">
              <span className="text-primary">Now showing</span> · {PROJECTS[active].name} · {pad(active + 1)}/{pad(N)}
            </p>
            <p className="hud-label hidden items-center gap-2 sm:flex">
              Scroll
              <ArrowDown size={12} weight="bold" />
              to travel
            </p>
          </div>
          <div className="relative mt-4 h-px w-full bg-[var(--line-strong)]">
            <motion.div style={{ scaleX: progress, originX: 0 }} className="absolute inset-0 bg-primary" />
            {PROJECTS.map((p, i) => (
              <span
                key={p.name}
                style={{ left: `${(i / (N - 1)) * 100}%` }}
                className={`absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${
                  i <= active ? "bg-primary" : "bg-[var(--line-strong)]"
                }`}
              />
            ))}
          </div>
        </div>

        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max gap-6 px-4 sm:px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
        >
          {PROJECTS.map((p, i) => (
            <TravelCard key={p.name} project={p} i={i} progress={progress} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** Reduced motion: the same cards in a row you swipe or scroll yourself. */
function Row() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
        {PROJECTS.map((p, i) => (
          <div key={p.name} className="snap-start">
            <Card project={p} i={i} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="projects"
      strong="Live"
      light="in production"
      index={3}
      inner={false}
      className="!pb-0"
      intro="An API monitoring platform, an RBI compliance system, an AI newsletter platform, a finance SaaS, an npm package people install every week, and the rest of what I have shipped."
      action={
        <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="btn-hud">
          All code on GitHub
          <ArrowUpRight size={12} weight="bold" />
        </a>
      }
    >
      {reduce ? <Row /> : <Travel />}
    </Section>
  );
}
