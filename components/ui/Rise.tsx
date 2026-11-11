"use client";
import { motion } from "framer-motion";

/* A heading whose words rise out of their own baseline, one after another. */
export default function Rise({ text, className = "", as = "h2", id, start = true, inView = true }:
  { text: string; className?: string; as?: "h1" | "h2" | "h3"; id?: string; start?: boolean; inView?: boolean }) {
  const Tag = motion[as];
  const trigger = inView ? { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } } : { animate: start ? "show" : "hide" };
  return (
    <Tag id={id} className={className} aria-label={text} initial="hide" {...trigger}
      variants={{ hide: {}, show: { transition: { staggerChildren: 0.045 } } }}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="scatter inline-block"
            variants={{ hide: { y: "112%" }, show: { y: 0, transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } } }}>
            {word}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
