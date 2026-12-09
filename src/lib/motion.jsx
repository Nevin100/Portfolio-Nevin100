/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";

// Base curve from the landing-page-design skill (B7).
export const EASE = [0.22, 1, 0.36, 1];

export const DURATION = {
  hover: 0.3,
  layout: 0.5,
  reveal: 0.7,
};

/**
 * Scroll reveal: rise 32px and fade in once as the element enters the viewport.
 * Under reduced motion it becomes a plain opacity fade.
 */
export function Reveal({ as = "div", delay = 0, y = 32, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: DURATION.reveal, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}

/** Stagger container + item variants for lists that reveal in reading order. */
export const staggerParent = (step = 0.06) => ({
  hidden: {},
  show: { transition: { staggerChildren: step } },
});

export const staggerChild = (reduce, y = 24) => ({
  hidden: { opacity: 0, y: reduce ? 0 : y },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.layout, ease: EASE } },
});
