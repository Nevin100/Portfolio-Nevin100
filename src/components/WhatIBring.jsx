/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { GithubLogo, GraduationCap, InstagramLogo, LinkedinLogo, MapPin, Notebook, XLogo } from "@phosphor-icons/react";

import SplitTitle from "./ui/SplitTitle";
import TiltCard from "./ui/TiltCard";
import Wireframe from "./ui/Wireframe";
import { EASE, Reveal } from "../lib/motion";
import { SOCIALS } from "../lib/site";
import profile from "../assets/nevin-dp.webp";
import devdocai from "../assets/projects/project14.webp";
import invoicer from "../assets/projects/project13.webp";
import newsmail from "../assets/projects/project11.webp";
import community from "../assets/community-meetup.webp";

// Each line on the left swaps the picture and the shouted caption on the right.
// `url` marks a product screen: it sits whole inside a browser frame.
const POINTS = [
  {
    title: "Agents that survive real users",
    shout: "Six agents in production",
    body: "DevDocAI runs six LangGraph agents with human review and diff aware updates, deployed on AWS ECS Fargate.",
    image: devdocai,
    url: "devdocai.nevinbali.me",
    alt: "DevDocAI landing page",
  },
  {
    title: "One engineer across the whole stack",
    shout: "Frontend to payments",
    body: "Next.js and TypeScript frontends, FastAPI and Node backends, PostgreSQL, and PayU and Razorpay payments shipped in production.",
    image: invoicer,
    url: "invoicer.nevinbali.me",
    alt: "Invoicer landing page",
  },
  {
    title: "I deploy what I build",
    shout: "99.9% uptime",
    body: "Docker, GitHub Actions, ECS and Cloudflare. NewsMail holds 99.9% uptime, and dep-inspector-cli ships to npm on every release.",
    image: newsmail,
    url: "newsmail.nevinbali.me",
    alt: "NewsMail newsletter platform",
  },
  {
    title: "I grow communities, not just code",
    shout: "150K+ builders",
    body: "Growth and operations lead for a 150K+ builder community. 10+ hackathons organized and 100+ members mentored.",
    image: community,
    alt: "A Geek Room meetup crowd gathered for a group photo",
  },
];

const LINKS = [
  { label: "GitHub", href: SOCIALS.github, Icon: GithubLogo },
  { label: "LinkedIn", href: SOCIALS.linkedin, Icon: LinkedinLogo },
  { label: "X", href: SOCIALS.x, Icon: XLogo },
  { label: "Instagram", href: SOCIALS.instagram, Icon: InstagramLogo },
  { label: "dev.to", href: SOCIALS.devto, Icon: Notebook },
];

const N = POINTS.length;
const STEP_MS = 6000;
const pad = (n) => String(n).padStart(2, "0");

// Laptops and up pin the section and scroll through the points. Windows under
// 760px tall get a compact stage so it still fits. Below 1024px wide there is no
// stage at all: every point is stacked with its own picture (StackedPoints).
const WIDE = "(min-width: 1024px)";
const PINNED = "(min-width: 1024px) and (min-height: 560px)";

function useMedia(query) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const set = () => setOn(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [query]);
  return on;
}

/** The picture. Product screens show whole, in a browser frame; photos fill it. */
function Frame({ p, reduce }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border bg-base-300 hairline">
      <AnimatePresence initial={false}>
        <motion.div
          key={p.image}
          className="absolute inset-0 flex flex-col"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {p.url ? (
            <>
              <div className="flex h-9 shrink-0 items-center gap-2 border-b bg-base-200 px-3 hairline">
                <span className="h-2.5 w-2.5 rounded-full bg-base-content/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-base-content/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-base-content/20" />
                <span className="caption-5 ml-3 truncate rounded-md bg-base-100 px-3 py-1 font-mono text-base-content/50">{p.url}</span>
              </div>
              <div className="grid min-h-0 flex-1 place-items-center p-3">
                <img src={p.image} alt={p.alt} loading="lazy" decoding="async" className="max-h-full w-full rounded-lg object-contain" />
              </div>
            </>
          ) : (
            <img src={p.image} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Phones and tablets: all four points in the page flow, each with its picture. */
function StackedPoints({ reduce }) {
  return (
    <ol className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-x-6 lg:hidden">
      {POINTS.map((pt, i) => (
        <Reveal as="li" key={pt.title} className="min-w-0">
          <Frame p={pt} reduce={reduce} />
          <h3 className="shout mt-5 flex items-baseline gap-3 text-base-content">
            <span className="caption-4 font-mono text-primary">{pad(i + 1)}</span>
            {pt.shout}
          </h3>
          <p className="title-3 mt-2 text-base-content/80">{pt.title}</p>
          <p className="body-6 mt-2 text-base-content/60">{pt.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Thin bar under the active line: scroll position when pinned, a timer otherwise. */
function StepBar({ pinned, running, progress, active }) {
  const seg = useTransform(progress, (v) => Math.min(1, Math.max(0, v * N - active)));
  if (pinned) {
    return <motion.span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full bg-primary" style={{ scaleX: seg, originX: 0 }} />;
  }
  if (!running) return null;
  return (
    <motion.span
      key={`bar-${active}`}
      aria-hidden="true"
      className="absolute -bottom-px left-0 h-px w-full bg-primary"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: STEP_MS / 1000, ease: EASE }}
      style={{ originX: 0 }}
    />
  );
}

export default function WhatIBring() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const wide = useMedia(WIDE);
  const pinned = useMedia(PINNED) && !reduce;
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = wide && !pinned && inView && !paused && !reduce;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pinned) setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N))));
  });

  // Wide but too short to pin: step through on a timer while on screen.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % N), STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);

  // When pinned, choosing a line scrolls to its part of the section.
  const choose = (i) => {
    if (!pinned || !ref.current) {
      setActive(i);
      return;
    }
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / N) * travel, behavior: "smooth" });
  };

  const p = POINTS[active];

  return (
    <section
      id="about"
      ref={ref}
      style={pinned ? { height: `${100 + N * 60}svh` } : undefined}
      className={`relative scroll-mt-24 ${pinned ? "" : "px-4 py-24 sm:px-6 lg:py-32"}`}
    >
      <div className={pinned ? "sticky top-0 flex h-svh items-center px-6 pt-16" : ""}>
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
          <div className="flex flex-col">
            <SplitTitle strong="Build. Ship." light="Lead." index={1} stack className="lg:!text-6xl [@media(max-height:760px)]:lg:!text-5xl" />
            <Reveal delay={0.12}>
              <p className="body-3 mt-6 text-base-content/60 [@media(max-height:760px)]:lg:hidden">
                I care less about the model call and more about everything around it: the data, the review loop, the deploy and the people who use it.
              </p>
            </Reveal>

            <StackedPoints reduce={reduce} />

            <Reveal delay={0.16} as="ol" className="mt-8 hidden border-t lg:block hairline [@media(max-height:760px)]:lg:mt-6" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
              {POINTS.map((pt, i) => {
                const on = i === active;
                return (
                  <li key={pt.title} className="relative border-b hairline">
                    <button type="button" onClick={() => choose(i)} aria-pressed={on} className="flex w-full items-center gap-4 py-3 text-left [@media(max-height:760px)]:lg:py-2">
                      <span className={`caption-4 font-mono transition-colors duration-300 ${on ? "text-primary" : "text-base-content/30"}`}>{pad(i + 1)}</span>
                      <span className={`title-2 transition-colors duration-300 ${on ? "text-base-content" : "text-base-content/50 hover:text-base-content/80"}`}>{pt.title}</span>
                    </button>
                    {on && <StepBar pinned={pinned} running={running} progress={scrollYProgress} active={active} />}
                  </li>
                );
              })}
            </Reveal>

            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4 [@media(max-height:760px)]:lg:mt-6">
              <img src={profile} alt="Portrait of Nevin Bali" width={200} height={200} loading="lazy" decoding="async" className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-[12rem] flex-1">
                <p className="title-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base-content">
                  Nevin Bali
                  <span className="caption-5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono uppercase tracking-widest text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Open to work
                  </span>
                </p>
                <p className="caption-2 mt-1 flex flex-wrap gap-x-4 gap-y-1 text-base-content/50 [@media(max-height:760px)]:lg:hidden">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap size={14} />
                    B.Tech CSE, MSIT · 2027 · CGPA 9.7
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={14} />
                    New Delhi · remote, full time and freelance
                  </span>
                </p>
              </div>
              <ul className="flex w-full gap-1 sm:w-auto">
                {LINKS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="grid h-9 w-9 place-items-center rounded-lg border text-base-content/70 transition-colors duration-300 hover:bg-base-content hover:text-base-100 hairline"
                    >
                      <Icon size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative hidden flex-col lg:flex">
            <Wireframe shape="ico" className="absolute -top-24 right-2 hidden h-20 w-20 lg:block [@media(max-height:760px)]:!hidden" />
            {/* On short windows the frame is capped by height, so the caption still fits. */}
            <TiltCard max={5} className="relative w-full lg:max-w-[calc((100svh-16rem)*1.6)]">
              <Frame p={p} reduce={reduce} />
            </TiltCard>
            {/* Captions stack in one grid cell and crossfade. mode="wait" could
                leave the old caption stuck when scrolling skips through points. */}
            <div className="relative mt-6 grid min-h-28 [@media(max-height:760px)]:lg:mt-4" aria-live="polite">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="[grid-area:1/1]"
                  initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p className="shout flex items-baseline gap-3 text-base-content">
                    <span className="caption-4 font-mono text-primary">{pad(active + 1)}</span>
                    {p.shout}
                  </p>
                  <p className="body-6 mt-3 max-w-lg text-base-content/60">{p.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
