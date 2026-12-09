/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

// Splits "150K+", "$5,000", "9.7" or "12,500+" into a number and its dressing,
// so the digits can count up while the prefix and suffix stay put.
function parse(value) {
  const m = String(value).match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  if (!m) return null;
  const raw = m[2];
  return {
    prefix: m[1],
    target: parseFloat(raw.replace(/,/g, "")),
    decimals: raw.includes(".") ? raw.split(".")[1].length : 0,
    commas: raw.includes(","),
    suffix: m[3],
  };
}

function format(n, p) {
  const fixed = n.toFixed(p.decimals);
  const out = p.commas ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: p.decimals }) : fixed;
  return `${p.prefix}${out}${p.suffix}`;
}

/** A number that counts up once when it scrolls into view. Text only, no layout shift. */
export default function CountUp({ value, className = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const p = parse(value);

  useEffect(() => {
    if (!p || !inView || reduce || !ref.current) return undefined;
    const node = ref.current;
    const controls = animate(0, p.target, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = format(v, p);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  // The final value renders first, so crawlers and no JS readers get the real number.
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
