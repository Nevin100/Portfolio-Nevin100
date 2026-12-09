import { motion, useScroll, useSpring } from "framer-motion";

/** A thin ember line along the top edge that fills as you read down the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, originX: 0 }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-0.5 bg-primary"
    />
  );
}
