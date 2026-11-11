"use client";
import { MotionConfig } from "motion/react";
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>{children}</MotionConfig>;
}
