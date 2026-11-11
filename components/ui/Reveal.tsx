"use client";
import { motion } from "framer-motion";

/* Rows fill down: a short rise with a blur that clears, staggered by index. */
export default function Reveal({ children, i = 0, className = "", as = "div" }:
  { children: React.ReactNode; i?: number; className?: string; as?: "div" | "li" | "section" | "p" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </M>
  );
}
