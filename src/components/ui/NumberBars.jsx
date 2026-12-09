/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";

import CountUp from "./CountUp";
import { EASE } from "../../lib/motion";

const VIEW = { once: true, amount: 0, margin: "0px 0px -5% 0px" };

/**
 * "150K+" -> { shown: "150,000", plus: true, n: 150000 }. Whole thousands are
 * written out in full; "22.9K" keeps its K so no false precision appears.
 */
function read(value) {
  const m = String(value).match(/^([\d.,]+)(K?)(\+?)$/);
  if (!m) return { shown: value, plus: false, n: 1 };
  const base = parseFloat(m[1].replace(/,/g, ""));
  const n = m[2] ? base * 1000 : base;
  const whole = Number.isInteger(base);
  const shown = m[2] && whole ? n.toLocaleString("en-US") : `${m[1]}${m[2]}`;
  return { shown, plus: Boolean(m[3]), n };
}

/**
 * Rows of huge figures, each with a bar. Bars use a log scale against the
 * largest row, so a 19 and a 150,000 both stay readable.
 */
export default function NumberBars({ rows, className = "" }) {
  const reduce = useReducedMotion();
  const parsed = rows.map((r) => ({ ...r, ...read(r.value) }));
  const max = Math.log10(Math.max(...parsed.map((r) => r.n)) + 1);

  return (
    <ul className={`divide-y divide-[var(--line)] ${className}`}>
      {parsed.map((r, i) => {
        const frac = Math.max(0.06, Math.log10(r.n + 1) / max);
        const Label = r.href ? "a" : "span";
        return (
          <li key={`${r.tag || ""} ${r.label}`} className="grid items-center gap-4 py-8 first:pt-0 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-12">
            <div className="flex flex-col">
              <p className="order-2 mt-3">
                <Label
                  {...(r.href ? { href: r.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`body-6 inline-flex items-center gap-2 text-base-content/60 ${r.href ? "transition-colors duration-300 hover:text-base-content" : ""}`}
                >
                  {r.tag && <span className="caption-5 font-mono uppercase tracking-widest text-primary">{r.tag}</span>}
                  {r.label}
                  {r.href && <ArrowUpRight size={12} weight="bold" />}
                </Label>
              </p>
              <p className="figure order-1 text-base-content">
                <CountUp value={r.shown} />
                {r.plus && <span className="text-primary">+</span>}
              </p>
            </div>
            {/* The track is what gets observed: a fill at scaleX(0) has no area,
                so watching the fill itself can miss the trigger. */}
            <motion.div
              className="h-3 overflow-hidden rounded-full bg-base-content/10"
              aria-hidden="true"
              initial={reduce ? "show" : "hidden"}
              whileInView="show"
              viewport={VIEW}
            >
              <motion.div
                className="h-full rounded-full bg-primary"
                style={{ width: `${frac * 100}%`, originX: 0 }}
                variants={{
                  hidden: { scaleX: 0 },
                  show: { scaleX: 1, transition: { duration: 1.2, ease: EASE, delay: reduce ? 0 : 0.1 + (i % 4) * 0.05 } },
                }}
              />
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}
