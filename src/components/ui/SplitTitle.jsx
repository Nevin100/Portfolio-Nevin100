/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

const VIEW = { once: true, margin: "0px 0px -10% 0px" };

/** One masked line: the text rises out of its own clip box. */
function Line({ children, className, delay, reduce }) {
  return (
    // The clip box is what the observer watches: the text inside starts fully
    // clipped, and a clipped element never counts as in view.
    <motion.span className="block overflow-hidden pb-[0.06em]" initial="hidden" whileInView="show" viewport={VIEW}>
      <motion.span
        className={`block ${className}`}
        variants={{
          hidden: { y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 },
          show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE, delay } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * Heavy word, thin ember word, small (01) index. `strong` and `light` are
 * sentence case strings; CSS sets them in capitals. With `stack` the two parts
 * sit on separate lines, otherwise they share one line where there is room.
 */
export default function SplitTitle({ strong, light, index, stack = false, as = "h2", className = "" }) {
  const reduce = useReducedMotion();
  const Tag = as;
  const idx = index ? <span className="split-index">({String(index).padStart(2, "0")})</span> : null;

  if (stack) {
    return (
      <Tag className={`split-title ${className}`}>
        <Line className="split-strong" delay={0} reduce={reduce}>{strong}</Line>
        <Line className="split-light" delay={0.08} reduce={reduce}>
          {light}
          {idx}
        </Line>
      </Tag>
    );
  }

  return (
    <Tag className={`split-title flex flex-wrap items-start gap-x-[0.25em] ${className}`}>
      <Line className="split-strong" delay={0} reduce={reduce}>{strong}</Line>
      <Line className="split-light" delay={0.08} reduce={reduce}>
        {light}
        {idx}
      </Line>
    </Tag>
  );
}
