import { motion, useReducedMotion } from "framer-motion";
import { staggerChild, staggerParent } from "../lib/motion";
import CountUp from "./ui/CountUp";

// Every number has a real source: the npm API, the Geek Room site, LinkedIn.
const STATS = [
  { value: "150K+", label: "Builders in the Geek Room community I run growth for" },
  { value: "900+", label: "npm downloads of dep-inspector-cli in 30 days" },
  { value: "10+", label: "Hackathons organized, and a 4x finalist myself" },
  { value: "5,922", label: "LinkedIn followers, built by shipping in public" },
];

export default function ProofStrip() {
  const reduce = useReducedMotion();
  return (
    <section aria-label="Proof" className="px-4 sm:px-6">
      <motion.dl
        variants={staggerParent(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-[var(--line)] hairline lg:grid-cols-4"
      >
        {STATS.map((s, i) => (
          <motion.div key={s.value} variants={staggerChild(reduce)} className="group relative bg-base-100 p-6 lg:p-8">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <CountUp
                value={s.value}
                className={`heading-3 metric block ${i % 2 ? "text-signal" : "text-base-content"}`}
              />
              <span className="caption-2 mt-2 block text-base-content/60">{s.label}</span>
            </dd>
            <span
              aria-hidden="true"
              className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 group-hover:scale-x-100 lg:inset-x-8"
            />
          </motion.div>
        ))}
      </motion.dl>
    </section>
  );
}
