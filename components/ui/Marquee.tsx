"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { experience } from "@/lib/content";

const WIDTHS = ["62%", "75%", "88%", "100%", "112%", "125%"];
const wrap = (min: number, max: number, v: number) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min;

/* The career path as one moving line, set wider at each step. It speeds up and turns with the scroll. */
export default function Marquee() {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2500, 2500], [6, -6], { clamp: true });
  const dir = useRef(-1);
  const still = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (still.current) return;
    const f = factor.get();
    if (f < 0) dir.current = 1; else if (f > 0) dir.current = -1;
    base.set(base.get() + dir.current * (0.0022 * delta) * (1 + Math.abs(f)));
  });

  const Line = ({ hidden }: { hidden?: boolean }) => (
    <span aria-hidden={hidden} className="flex shrink-0 items-baseline">
      {experience.path.map((p, i) => (
        <span key={p} className="flex items-baseline">
          <span style={{ fontStretch: WIDTHS[i], fontWeight: 380 + i * 80 }} className={i === experience.path.length - 1 ? "text-accent" : ""}>{p}</span>
          <span className="mx-[0.35em] text-faint [font-stretch:100%] [font-weight:300]">/</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden border-y border-rule py-6 md:py-9" role="img" aria-label={"Career path: " + experience.path.join(", ")}>
      <motion.div style={{ x, skewX: skew }} className="flex w-max whitespace-nowrap text-[clamp(3rem,9.5vw,8.5rem)] leading-none tracking-[-0.03em] will-change-transform">
        <Line hidden /><Line hidden />
      </motion.div>
    </div>
  );
}
