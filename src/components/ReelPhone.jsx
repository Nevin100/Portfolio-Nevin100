/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import { ChatCircle, Heart, InstagramLogo, PaperPlaneTilt, Play } from "@phosphor-icons/react";

import TiltCard from "./ui/TiltCard";
import { EASE } from "../lib/motion";
import { INSTAGRAM } from "../data/growth";

// A phone built from layered divs in CSS 3D, playing a tiny looped version of
// the database sharding reel: one database splits into three shards and joins
// back. Everything moves with transform and opacity only.

const LOOP = { duration: 4.8, repeat: Infinity, ease: EASE, times: [0, 0.3, 0.7, 1] };

function Shards({ reduce }) {
  const shards = [
    { x: -64, label: "A to H" },
    { x: 0, label: "I to P" },
    { x: 64, label: "Q to Z" },
  ];
  return (
    <div className="relative h-36 w-full">
      {/* Router line the shards hang from */}
      <motion.span
        className="absolute left-1/2 top-3 h-px w-40 -translate-x-1/2 bg-primary/60"
        style={{ originX: 0.5 }}
        animate={reduce ? undefined : { scaleX: [0, 1, 1, 0] }}
        transition={LOOP}
      />
      {shards.map((s, i) => (
        <motion.div
          key={s.label}
          className="absolute left-1/2 top-8 -ml-7 flex w-14 flex-col items-center gap-1"
          animate={reduce ? { x: s.x } : { x: [0, s.x, s.x, 0] }}
          transition={{ ...LOOP, delay: reduce ? 0 : i * 0.06 }}
        >
          <span className="flex w-12 flex-col gap-0.5">
            <span className="h-2 rounded-full border border-base-content/40 bg-base-300" />
            <span className={`h-6 rounded-md border ${i === 1 ? "border-primary bg-primary/20" : "border-base-content/40 bg-base-300"}`} />
            <span className="h-2 rounded-full border border-base-content/40 bg-base-300" />
          </span>
          <motion.span
            className="caption-5 font-mono text-base-content/60"
            animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1, 0] }}
            transition={LOOP}
          >
            {s.label}
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}

export default function ReelPhone() {
  const reduce = useReducedMotion();
  return (
    <div className="relative grid place-items-center py-10" style={{ perspective: 1400 }}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: EASE }}
      >
        <TiltCard max={10} className="relative">
          <div style={{ transform: "rotateY(-18deg) rotateX(6deg)", transformStyle: "preserve-3d" }} className="relative">
            {/* Thickness: a darker plate a little behind the face. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[2.5rem] bg-base-300 shadow-ember-lg"
              style={{ transform: "translateZ(-18px) translateX(10px)" }}
            />

            <div className="relative h-[28rem] w-56 overflow-hidden rounded-[2.5rem] border-[6px] bg-base-100" style={{ borderColor: "var(--line-strong)" }}>
              {/* Notch */}
              <span className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-base-300" />

              <div className="flex h-full flex-col px-4 pb-4 pt-9">
                <div className="flex items-center justify-between">
                  <span className="title-4 text-base-content">Reels</span>
                  <InstagramLogo size={16} className="text-base-content/70" />
                </div>

                <div className="mt-6">
                  <p className="caption-5 font-mono uppercase tracking-widest text-primary">System design · 60s</p>
                  <p className="title-2 mt-2 text-base-content">Database sharding, explained</p>
                </div>

                <div className="mt-6">
                  <Shards reduce={reduce} />
                </div>

                <div className="mt-auto flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="caption-4 truncate text-base-content">{INSTAGRAM.handle}</p>
                    <p className="caption-5 mt-1 flex items-center gap-1 text-base-content/50">
                      <Play size={10} weight="fill" />
                      {INSTAGRAM.reelViews} views
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-3 text-base-content/70">
                    <Heart size={18} />
                    <ChatCircle size={18} />
                    <PaperPlaneTilt size={18} />
                  </div>
                </div>

                {/* Playback bar */}
                <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-base-content/15">
                  <motion.span
                    className="block h-full bg-primary"
                    style={{ originX: 0 }}
                    animate={reduce ? { scaleX: 0.6 } : { scaleX: [0, 1] }}
                    // A video scrubber moves at constant speed, so this loop is linear.
                    transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </div>
            </div>

            {/* Chips floating in front of the phone */}
            <motion.span
              className="hud-label absolute -left-32 top-40 hidden whitespace-nowrap rounded-lg sm:block border bg-base-200 px-3 py-2 text-base-content shadow-lift hairline"
              style={{ z: 60 }}
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: EASE }}
            >
              <span className="text-primary">{INSTAGRAM.reelViews}</span> views
            </motion.span>
            <motion.span
              className="hud-label absolute -right-28 top-12 hidden whitespace-nowrap rounded-lg sm:block border bg-base-200 px-3 py-2 text-base-content shadow-lift hairline"
              style={{ z: 40 }}
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: EASE, delay: 0.6 }}
            >
              First reel
            </motion.span>
          </div>
        </TiltCard>
      </motion.div>
    </div>
  );
}
