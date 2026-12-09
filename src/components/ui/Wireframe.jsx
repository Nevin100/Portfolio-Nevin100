/* eslint-disable react/prop-types */
import { useMemo, useRef } from "react";
import { useAnimationFrame, useInView, useReducedMotion, useScroll } from "framer-motion";

// Small 3D wireframe objects, projected to SVG by hand: no WebGL context, a
// few hundred bytes of geometry each. Edges facing the viewer draw strong,
// edges behind draw faint, and the vertices facing you carry an ember dot.

const PHI = (1 + Math.sqrt(5)) / 2;

/** Connect every pair of vertices that sits at the shortest distance. */
function byDistance(v) {
  let min = Infinity;
  for (let i = 0; i < v.length; i++)
    for (let j = i + 1; j < v.length; j++) min = Math.min(min, dist(v[i], v[j]));
  const e = [];
  for (let i = 0; i < v.length; i++)
    for (let j = i + 1; j < v.length; j++) if (Math.abs(dist(v[i], v[j]) - min) < 1e-3) e.push([i, j]);
  return e;
}
function dist(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
function normalize(v, r = 1) {
  const m = Math.max(...v.map((p) => Math.hypot(...p)));
  return v.map((p) => p.map((c) => (c / m) * r));
}

/** Rings of points joined around and, optionally, between rings. */
function rings(list, joinAcross) {
  const v = [];
  const e = [];
  list.forEach((ring) => {
    const start = v.length;
    ring.forEach((p, i) => {
      v.push(p);
      e.push([start + i, start + ((i + 1) % ring.length)]);
    });
  });
  if (joinAcross) {
    const n = list[0].length;
    for (let r = 0; r < list.length - 1; r++)
      for (let i = 0; i < n; i += joinAcross) e.push([r * n + i, (r + 1) * n + i]);
  }
  return { v, e };
}

const SHAPES = {
  cube() {
    const v = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x, y, z]);
    const n = normalize(v, 0.95);
    return { v: n, e: byDistance(n) };
  },
  octa() {
    const v = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    return { v, e: byDistance(v) };
  },
  ico() {
    const v = [];
    for (const a of [-1, 1]) for (const b of [-PHI, PHI]) v.push([0, a, b], [a, b, 0], [b, 0, a]);
    const n = normalize(v);
    return { v: n, e: byDistance(n) };
  },
  globe() {
    const list = [];
    const seg = 24;
    for (const lat of [-60, -30, 0, 30, 60]) {
      const r = Math.cos((lat * Math.PI) / 180);
      const y = Math.sin((lat * Math.PI) / 180);
      list.push(Array.from({ length: seg }, (_, i) => {
        const a = (i / seg) * Math.PI * 2;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      }));
    }
    const g = rings(list, 0);
    // Meridians
    const mer = 6;
    for (let m = 0; m < mer; m++) {
      const a = (m / mer) * Math.PI;
      const start = g.v.length;
      const steps = 24;
      for (let i = 0; i < steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        g.v.push([Math.cos(a) * Math.cos(t), Math.sin(t), Math.sin(a) * Math.cos(t)]);
        g.e.push([start + i, start + ((i + 1) % steps)]);
      }
    }
    return g;
  },
  torus() {
    const list = [];
    const R = 0.68;
    const r = 0.3;
    const major = 18;
    const minor = 10;
    for (let j = 0; j < minor; j++) {
      const b = (j / minor) * Math.PI * 2;
      list.push(Array.from({ length: major }, (_, i) => {
        const a = (i / major) * Math.PI * 2;
        return [(R + r * Math.cos(b)) * Math.cos(a), r * Math.sin(b), (R + r * Math.cos(b)) * Math.sin(a)];
      }));
    }
    const g = rings(list, 0);
    for (let i = 0; i < major; i += 2)
      for (let j = 0; j < minor; j++) g.e.push([j * major + i, ((j + 1) % minor) * major + i]);
    return g;
  },
  layers() {
    // Three stacked plates: the stack.
    const list = [-0.55, 0, 0.55].map((y) => [[-0.85, y, -0.85], [0.85, y, -0.85], [0.85, y, 0.85], [-0.85, y, 0.85]]);
    return rings(list, 1);
  },
  pyramid() {
    const v = [[0, 1, 0], [-0.9, -0.6, -0.9], [0.9, -0.6, -0.9], [0.9, -0.6, 0.9], [-0.9, -0.6, 0.9]];
    const e = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1]];
    return { v, e };
  },
};

function project(v, ax, ay) {
  const [x, y, z] = v;
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  const f = 3.4 / (3.4 - z2);
  return [x1 * f * 0.78, -y2 * f * 0.78, z2];
}

/**
 * A slowly turning wireframe. Scrolling past it adds to the turn, so it feels
 * tied to the page. It only animates while on screen and stands still under
 * reduced motion.
 */
export default function Wireframe({ shape = "ico", className = "", speed = 1, tilt = 0.45 }) {
  const ref = useRef(null);
  const front = useRef(null);
  const back = useRef(null);
  const dots = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "120px" });
  const geo = useMemo(() => (SHAPES[shape] || SHAPES.ico)(), [shape]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drawn = useRef(false);

  useAnimationFrame((t) => {
    if (!front.current || (!inView && drawn.current)) return;
    if (reduce && drawn.current) return;
    drawn.current = true;
    const s = scrollYProgress.get();
    const ay = reduce ? 0.6 : (t / 1000) * 0.22 * speed + s * Math.PI * 1.1;
    const ax = tilt + (reduce ? 0 : (s - 0.5) * 0.5);
    const p = geo.v.map((v) => project(v, ax, ay));
    let df = "";
    let db = "";
    for (const [a, b] of geo.e) {
      const seg = `M${p[a][0].toFixed(3)} ${p[a][1].toFixed(3)}L${p[b][0].toFixed(3)} ${p[b][1].toFixed(3)}`;
      if (p[a][2] + p[b][2] > 0) df += seg;
      else db += seg;
    }
    let dd = "";
    if (geo.v.length <= 20) {
      for (const q of p) {
        if (q[2] <= 0.15) continue;
        const r = 0.028;
        dd += `M${(q[0] - r).toFixed(3)} ${q[1].toFixed(3)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
      }
    }
    front.current.setAttribute("d", df);
    back.current.setAttribute("d", db);
    dots.current.setAttribute("d", dd);
  });

  return (
    <svg ref={ref} viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true" className={`overflow-visible ${className}`}>
      <path ref={back} className="fill-none stroke-base-content/15" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path ref={front} className="fill-none stroke-base-content/70" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path ref={dots} className="fill-primary" />
    </svg>
  );
}
