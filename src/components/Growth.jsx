/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Article, InstagramLogo, Package } from "@phosphor-icons/react";

import Section from "./ui/Section";
import CountUp from "./ui/CountUp";
import TiltCard from "./ui/TiltCard";
import SplitTitle from "./ui/SplitTitle";
import NumberBars from "./ui/NumberBars";
import { EASE, Reveal, staggerChild, staggerParent } from "../lib/motion";
import { INSTAGRAM, NPM, NPM_CURVE, NUMBERS, TRACTION, WRITING } from "../data/growth";
import ReelPhone from "./ReelPhone";

const VIEW = { once: true, margin: "0px 0px -15% 0px" };
const pad = (n) => String(n).padStart(2, "0");

/** Big numbered card: icon top left, index top right, a live widget, then a shouted title. */
function BentoCard({ n, Icon, title, body, children }) {
  return (
    <TiltCard max={4} as="article" className="surface relative flex h-full flex-col gap-8 overflow-hidden p-6 lg:p-8">
      <div className="flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl border text-base-content" style={{ borderColor: "var(--line-strong)" }}>
          <Icon size={24} />
        </span>
        <span className="caption-5 font-mono text-base-content/40">{pad(n)}</span>
      </div>
      <div style={{ transform: "translateZ(28px)" }}>{children}</div>
      <div className="mt-auto">
        <h3 className="shout text-base-content">{title}</h3>
        <p className="body-6 mt-3 max-w-md text-base-content/60">{body}</p>
      </div>
    </TiltCard>
  );
}

/** "Published" panel: the series and posts, one row each. */
function PublishedList() {
  const reduce = useReducedMotion();
  const rows = [
    { tag: "dev.to", title: WRITING[0].title, meta: "7 parts", href: WRITING[0].href },
    { tag: "dev.to", title: WRITING[1].title, meta: "5 posts", href: WRITING[1].href },
    { tag: "LinkedIn", title: "Top post so far", meta: "13K seen" },
  ];
  return (
    <div className="ml-auto w-full max-w-sm rounded-xl border bg-base-100 p-3 hairline">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="caption-5 font-mono text-base-content/50">Published</span>
        <span className="caption-5 flex items-center gap-2 font-mono text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          in public
        </span>
      </div>
      <motion.ul variants={staggerParent(0.1)} initial="hidden" whileInView="show" viewport={VIEW} className="flex flex-col gap-2">
        {rows.map((r, i) => {
          const Row = r.href ? "a" : "div";
          return (
            <motion.li key={r.title} variants={staggerChild(reduce, 12)}>
              <Row
                {...(r.href ? { href: r.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2 transition-colors duration-300 ${
                  i === 0 ? "border-primary/60" : "hairline"
                } ${r.href ? "hover:bg-base-200" : ""}`}
              >
                <span className={`caption-5 w-16 shrink-0 font-mono uppercase ${i === 0 ? "text-primary" : "text-base-content/50"}`}>{r.tag}</span>
                <span className="caption-1 min-w-0 flex-1 truncate text-base-content">{r.title}</span>
                <span className="caption-5 shrink-0 font-mono text-base-content/50">{r.meta}</span>
              </Row>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}

/** Weekly downloads as rows of dots, one dot per 40 downloads. */
function DownloadDots() {
  const reduce = useReducedMotion();
  const per = 40;
  const cols = 20;
  const last = NPM.points.at(-1);
  return (
    <a
      href={NPM.link}
      target="_blank"
      rel="noopener noreferrer"
      className="ml-auto block w-full max-w-sm rounded-xl border bg-base-100 p-4 transition-colors duration-300 hover:border-primary/60 hairline"
    >
      <div className="flex items-center justify-between">
        <span className="caption-5 font-mono text-base-content/50">Weekly downloads · npm</span>
        <span className="caption-5 flex items-center gap-2 font-mono text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          best week
        </span>
      </div>
      <CountUp value={String(last.value)} className="heading-3 metric mt-2 block text-base-content" />
      <div className="mt-4 flex flex-col gap-3">
        {NPM.points.map((p, r) => {
          const on = Math.round(p.value / per);
          const isLast = r === NPM.points.length - 1;
          return (
            <div key={p.label}>
              <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1">
                {Array.from({ length: cols }, (_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: reduce ? 1 : 0.15, scale: reduce ? 1 : 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEW}
                    transition={{ duration: 0.4, ease: EASE, delay: reduce ? 0 : r * 0.25 + i * 0.025 }}
                    className={`aspect-square rounded-full ${
                      i < on ? (isLast && i === on - 1 ? "bg-primary" : "bg-base-content/80") : "bg-base-content/10"
                    }`}
                  />
                ))}
              </div>
              <p className="caption-5 mt-1 flex justify-between font-mono text-base-content/40">
                <span>{p.label}</span>
                <span>{p.value}</span>
              </p>
            </div>
          );
        })}
      </div>
      <p className="caption-5 mt-3 font-mono text-base-content/30">One dot is {per} downloads</p>
    </a>
  );
}

/** Catmull Rom through the points, as cubic Bezier segments. */
function smooth(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** dep-inspector-cli weekly downloads, release by release, drawn as it comes into view. */
function ProjectCurve() {
  const reduce = useReducedMotion();
  const W = 1000;
  const H = 320;
  const base = H - 60;
  const vals = NPM_CURVE.map((p) => p.value);
  const min = Math.min(...vals) - 60;
  const max = Math.max(...vals) + 20;
  const pts = NPM_CURVE.map((p, i) => [
    40 + (i / (NPM_CURVE.length - 1)) * (W - 80),
    base - ((p.value - min) / (max - min)) * (base - 40),
  ]);
  const line = smooth(pts);
  const area = `${line} L${pts.at(-1)[0]} ${base} L${pts[0][0]} ${base} Z`;
  const first = NPM_CURVE[0];
  const last = NPM_CURVE.at(-1);
  const growth = Math.round(((last.value - first.value) / first.value) * 100);

  return (
    <figure className="surface relative overflow-hidden p-6 lg:p-8">
      <figcaption className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl border text-base-content" style={{ borderColor: "var(--line-strong)" }}>
            <Package size={22} />
          </span>
          <div>
            <p className="caption-5 font-mono text-base-content/50">Weekly npm downloads, first publish to best week</p>
            <p className="title-2 text-base-content">dep-inspector-cli · release by release</p>
          </div>
        </div>
        <p className="text-right">
          <CountUp value={`+${growth}%`} className="heading-3 metric block text-primary" />
          <span className="caption-5 font-mono text-base-content/50">since first publish</span>
        </p>
      </figcaption>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-6 w-full overflow-visible" role="img" aria-label={`Weekly downloads of dep-inspector-cli rose from ${first.value} to ${last.value}`}>
        <line x1="20" x2={W - 20} y1={base} y2={base} className="stroke-base-content/20" strokeWidth="1" />
        <motion.path
          d={area}
          className="fill-primary/10"
          initial={{ opacity: reduce ? 1 : 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEW}
          transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : 1.1 }}
        />
        <motion.path
          d={line}
          className="fill-none stroke-primary"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={VIEW}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {pts.map(([x, y], i) => {
          const edge = i === 0 || i === pts.length - 1;
          return (
            <g key={i}>
              <circle cx={x} cy={base} r="5" className="fill-base-content/70" />
              <text x={x} y={base + 32} textAnchor="middle" className="fill-base-content/50 font-mono" style={{ fontSize: 14 }}>
                {NPM_CURVE[i].label}
              </text>
              <motion.circle
                cx={x}
                cy={y}
                r={edge ? 11 : 6}
                strokeWidth={edge ? 5 : 3}
                className="fill-base-200 stroke-primary"
                initial={{ opacity: reduce ? 1 : 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEW}
                transition={{ duration: 0.4, ease: EASE, delay: reduce ? 0 : 0.2 + (i / pts.length) * 1.4 }}
              />
            </g>
          );
        })}
        <text x={pts[0][0] + 24} y={pts[0][1] - 20} className="fill-base-content/70" style={{ fontSize: 20 }}>
          {first.value} a week
        </text>
        <text x={pts.at(-1)[0] - 24} y={pts.at(-1)[1] - 8} textAnchor="end" className="fill-base-content font-bold uppercase" style={{ fontSize: 32, letterSpacing: "-0.03em" }}>
          {last.value} a week
        </text>
      </svg>
    </figure>
  );
}

export default function Growth() {
  return (
    <Section
      id="growth"
      strong="Growing"
      light="in public"
      index={7}
      shape="globe"
      intro="Every release gets written up with its real numbers. Writing builds trust, shipping builds usage, and the audience keeps compounding."
    >
      <div className="mb-24">
        <SplitTitle as="h3" strong="Traction on" light="what I shipped" />
        <Reveal delay={0.12}>
          <p className="body-3 mb-12 mt-6 max-w-2xl text-base-content/60">
            Real usage first. npm counts come from the public npm API. Subdomain counts are Cloudflare DNS queries over 30 days, a sign of steady use rather than a visitor count.
          </p>
        </Reveal>
        <NumberBars rows={TRACTION} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal className="h-full min-w-0">
          <BentoCard
            n={1}
            Icon={Article}
            title="Writing that builds trust"
            body="19 posts on dev.to, 1,181 followers reading along, and two complete build series written while the code was still moving."
          >
            <PublishedList />
          </BentoCard>
        </Reveal>
        <Reveal delay={0.08} className="h-full min-w-0">
          <BentoCard
            n={2}
            Icon={Package}
            title="Shipping people install"
            body={`dep-inspector-cli went from ${NPM.points[0].value} weekly downloads at launch to ${NPM.points.at(-1).value} in its best week, one public release at a time.`}
          >
            <DownloadDots />
          </BentoCard>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <div className="surface grid items-center gap-10 p-6 lg:grid-cols-[1fr_1.1fr] lg:p-10">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-xl border text-base-content" style={{ borderColor: "var(--line-strong)" }}>
              <InstagramLogo size={24} />
            </span>
            <h3 className="shout mt-8 text-base-content">System design in 60 seconds</h3>
            <p className="body-6 mt-3 max-w-md text-base-content/60">
              Short reels that explain one idea each. The first one, on database sharding, passed {INSTAGRAM.reelViews} views.
            </p>
            <dl className="mt-8 grid max-w-sm grid-cols-2 gap-px overflow-hidden rounded-xl border bg-[var(--line)] hairline">
              <div className="flex flex-col-reverse bg-base-100 p-4">
                <dt className="caption-5 mt-1 text-base-content/50">views on the first reel</dt>
                <dd>
                  <CountUp value={INSTAGRAM.reelViews} className="heading-4 metric block text-primary" />
                </dd>
              </div>
              <div className="flex flex-col-reverse bg-base-100 p-4">
                <dt className="caption-5 mt-1 text-base-content/50">followers so far</dt>
                <dd>
                  <CountUp value={INSTAGRAM.followers} className="heading-4 metric block text-base-content" />
                </dd>
              </div>
            </dl>
            <a href={INSTAGRAM.href} target="_blank" rel="noopener noreferrer" className="btn-hud mt-8">
              Follow {INSTAGRAM.handle}
              <ArrowUpRight size={12} weight="bold" />
            </a>
          </div>
          <ReelPhone />
        </div>
      </Reveal>

      <Reveal className="mt-24">
        <ProjectCurve />
      </Reveal>

      <div className="mt-24">
        <SplitTitle as="h3" strong="Numbers that" light="compound" />
        <Reveal delay={0.12}>
          <p className="body-3 mb-12 mt-6 max-w-xl text-base-content/60">
            Every channel, measured from the source. Bars use a log scale so every figure stays readable.
          </p>
        </Reveal>
        <NumberBars rows={NUMBERS} />
      </div>
    </Section>
  );
}
