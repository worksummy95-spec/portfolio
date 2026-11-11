"use client";
import { motion } from "framer-motion";

/* Every route change draws a blind of ink up off the page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div aria-hidden className="intro pointer-events-none fixed inset-0 z-[110] origin-top bg-field"
        initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
