/* eslint-disable react/prop-types */
import { lazy, Suspense, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { HandGrabbing } from "@phosphor-icons/react";

import { Reveal } from "../lib/motion";

const FlexCarousel = lazy(() => import("./fx/FlexCarousel.jsx"));

// A still, scrollable strip for reduced motion and browsers without WebGL2.
function Strip({ items }) {
  return (
    <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
      {items.map((g) => (
        <li key={g.title} className="w-72 shrink-0 snap-start sm:w-96">
          <img src={g.src} alt={`${g.title} screen`} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl border object-cover hairline" />
          <p className="title-4 mt-3 text-base-content">{g.title}</p>
          <p className="caption-5 text-base-content/50">{g.subtitle}</p>
        </li>
      ))}
    </ul>
  );
}

/** Liquid lens gallery of screens. Drag, use the arrow keys, or click to focus. */
export default function Gallery({ items, label = "Screens" }) {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState(null);
  useEffect(() => {
    try {
      setWebgl(Boolean(document.createElement("canvas").getContext("webgl2")));
    } catch {
      setWebgl(false);
    }
  }, []);

  const live = webgl && !reduce;

  return (
    <Reveal className="mb-16">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="hud-label">{label} · {String(items.length).padStart(2, "0")}</p>
        {live && (
          <p className="hud-label flex items-center gap-2">
            <HandGrabbing size={14} />
            Drag or use arrow keys
          </p>
        )}
      </div>
      {live ? (
        <div className="relative h-80 overflow-hidden rounded-2xl border bg-base-200 hairline sm:h-96">
          <Suspense fallback={<div className="h-full w-full" />}>
            <FlexCarousel
              items={items.map((g) => ({ ...g, alt: `${g.title} screen` }))}
              preset="arch"
              intro="rise"
              cardHeight={0.5}
              gap={16}
              radius={12}
              fit="landscape"
              captureWheel={false}
            />
          </Suspense>
        </div>
      ) : webgl === false || reduce ? (
        <Strip items={items} />
      ) : (
        <div className="h-80 rounded-2xl border bg-base-200 hairline sm:h-96" />
      )}
    </Reveal>
  );
}
