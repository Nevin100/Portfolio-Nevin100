import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Mandatory tagline reveal (skill B11): each word goes from muted to full
// colour, one at a time, as it crosses a trigger line in the viewport.
const LINES = [
  "Most AI projects stop at the demo.",
  "Mine ship with real users, uptime and a CI pipeline behind them.",
];

const WORDS = LINES.map((line) => line.split(" "));
const TOTAL = WORDS.flat().length;

export default function TaglineReveal() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [lit, setLit] = useState(reduce ? TOTAL : 0);

  useEffect(() => {
    if (reduce) {
      setLit(TOTAL);
      return;
    }
    let frame = 0;
    // One scroll listener, throttled through requestAnimationFrame.
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress runs from the block's top hitting 80% of the viewport
      // to its bottom passing 45%, so words light up as you read down.
      const start = vh * 0.8;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (rect.height + start - end);
      const clamped = Math.min(1, Math.max(0, progress));
      setLit(Math.round(clamped * TOTAL));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce]);

  let index = 0;
  return (
    <section id="manifesto" aria-label="What drives my work" className="scroll-mt-24 px-4 py-32 sm:px-6 lg:py-40">
      <p ref={ref} className="display-2 mx-auto max-w-hero text-center text-base-content lg:max-w-4xl">
        <span className="sr-only">{LINES.join(" ")}</span>
        <span aria-hidden>
          {WORDS.map((line, li) => (
            <span key={li} className="block">
              {line.map((word, wi) => {
                const on = index++ < lit;
                return (
                  <span
                    key={wi}
                    className="transition-opacity duration-500"
                    style={{ opacity: on ? 1 : 0.28 }}
                  >
                    {word}
                    {wi < line.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      </p>
    </section>
  );
}
