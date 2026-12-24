"use client";
import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { meta } from "@/lib/content";

const STRIPS = 6;

/*
 * Opening sequence, once per session: the sheet loads as a solid field of ink,
 * a counter runs, then the field lifts away column by column.
 */
export default function Intro() {
  const [phase, setPhase] = useState<"count" | "lift" | "gone">("count");
  const n = useMotionValue(0);
  const label = useTransform(n, (v) => String(Math.round(v)).padStart(3, "0"));

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "done" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("gone"); return; }
    const controls = animate(n, 100, { duration: 1.15, ease: [0.3, 0, 0.1, 1], onComplete: () => setPhase("lift") });
    return () => controls.stop();
  }, [n]);

  useEffect(() => {
    if (phase !== "lift") return;
    const id = window.setTimeout(() => {
      document.documentElement.dataset.intro = "done";
      try { sessionStorage.setItem("intro", "1"); } catch {}
      window.dispatchEvent(new Event("intro-done"));
    }, 420);
    const end = window.setTimeout(() => setPhase("gone"), 1300);
    return () => { window.clearTimeout(id); window.clearTimeout(end); };
  }, [phase]);

  if (phase === "gone") return null;
  return (
    <div className="intro pointer-events-none fixed inset-0 z-[120]" aria-hidden>
      <div className="absolute inset-0 flex">
        {Array.from({ length: STRIPS }).map((_, i) => (
          <motion.span key={i} className="h-full flex-1 bg-field"
            animate={phase === "lift" ? { y: "-101%" } : { y: 0 }}
            transition={{ duration: 0.85, delay: i * 0.055, ease: [0.76, 0, 0.24, 1] }} />
        ))}
      </div>
      <motion.div className="absolute inset-0 flex flex-col justify-between p-4 text-onfield md:p-6"
        animate={phase === "lift" ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <span className="mono">=LOAD(portfolio)</span>
        <motion.span className="display block text-[clamp(2.6rem,9vw,8.5rem)]"
          initial={{ fontStretch: "62%", fontWeight: 300 }} animate={{ fontStretch: "125%", fontWeight: 760 }}
          transition={{ duration: 1.15, ease: [0.3, 0, 0.1, 1] }}>
          Sumanth Manjunath
        </motion.span>
        <span className="flex items-end justify-between">
          <span className="text-lg font-medium opacity-80">{meta.role}</span>
          <motion.span className="display num text-[clamp(2.6rem,7vw,6rem)]">{label}</motion.span>
        </span>
      </motion.div>
    </div>
  );
}
