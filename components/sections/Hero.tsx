"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, FileText } from "@phosphor-icons/react";
import Stamps from "@/components/ui/Stamp";
import CellField from "@/components/ui/CellField";
import { useIntroDone } from "@/hooks/useIntroDone";
import { hero, meta, register } from "@/lib/content";

/*
 * The hero is the claim, demonstrated. Four real problems arrive as loose
 * fragments and settle into a register: as found, what was built, the evidence,
 * the status. The switch replays it.
 */

/* Where each cell sits before it is structured: [x in vw, y in px, rotation]. Fixed, so server and client agree. */
const LOOSE: [number, number, number][][] = [
  [[-5, 34, -6], [8, -58, 4], [-12, 26, 9]],
  [[11, -28, 5], [-8, 52, -8], [6, -16, -4]],
  [[-9, -46, 7], [12, 30, -5], [-4, 62, 7]],
  [[7, -78, -9], [-11, -24, 4], [9, -54, -7]],
];
const spring = { type: "spring", stiffness: 120, damping: 17, mass: 0.9 } as const;
const COLS = "lg:grid-cols-[3rem_minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_17rem_3rem]";

function Cell({ at, sorted, order, className, children }:
  { at: [number, number, number]; sorted: boolean; order: number; className: string; children: React.ReactNode }) {
  return (
    <motion.span
      className={"scatter block will-change-transform " + className}
      initial={{ x: `${at[0]}vw`, y: at[1], rotate: at[2] }}
      animate={sorted ? { x: "0vw", y: 0, rotate: 0 } : { x: `${at[0]}vw`, y: at[1], rotate: at[2] }}
      transition={{ ...spring, delay: sorted ? order * 0.035 : 0 }}>
      {children}
    </motion.span>
  );
}

export default function Hero() {
  const [sorted, setSorted] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  const go = useIntroDone();

  useEffect(() => {
    if (!go) return;
    const id = window.setTimeout(() => setSorted(true), 1250);
    return () => window.clearTimeout(id);
  }, [go]);

  const fade = "scatter-fade transition-opacity duration-700 ease-out " + (sorted ? "opacity-100" : "opacity-0");

  return (
    <section id="top" tabIndex={-1} className="relative flex min-h-[calc(100dvh-var(--bar)*2)] flex-col justify-between overflow-hidden outline-none">
      <CellField />
      <div className="relative mx-auto grid w-full max-w-wrap gap-8 px-4 pt-10 md:px-6 md:pt-14 lg:grid-cols-12 lg:gap-6">
        <h1 className="display text-[clamp(2.5rem,5.75vw,5.25rem)] lg:col-span-9">
          {["I bring structure to", "complex business and", "digital problems."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="scatter block" initial={{ y: "108%" }} animate={go ? { y: 0 } : { y: "108%" }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}>
                {i === 0 ? (
                  <>
                    I bring{" "}
                    <span className={"text-accent transition-[font-stretch,font-weight] duration-[1400ms] ease-out " + (sorted ? "[font-stretch:125%] [font-weight:760]" : "[font-stretch:62%] [font-weight:300]")}>
                      structure
                    </span>{" "}
                    to
                  </>
                ) : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="flex flex-col gap-6 lg:col-span-3 lg:justify-end lg:pb-2"
          initial={{ opacity: 0, y: 16 }} animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.9, delay: 0.7 }}>
          <p className="max-w-[40ch] text-lg leading-snug text-mute">{hero.short}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="btn btn-solid">See the work <ArrowDown size={16} weight="bold" aria-hidden /></a>
            <a href={meta.resume} target="_blank" rel="noreferrer" className="btn"><FileText size={16} weight="bold" aria-hidden /> Résumé</a>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-12 w-full max-w-wrap px-4 pb-6 md:px-6 lg:mt-10">
        <div className="mb-3 flex items-end justify-between gap-4">
          <p className="max-w-[34ch] text-sm leading-snug text-mute md:max-w-none">Four problems, as I found them and as I left them.</p>
          <div role="group" aria-label="Register view" className="relative flex shrink-0 border border-ink text-sm font-semibold">
            {[["As found", false], ["Structured", true]].map(([label, value]) => (
              <button key={String(label)} type="button" aria-pressed={sorted === value} onClick={() => setSorted(value as boolean)}
                className={"relative z-10 h-9 cursor-pointer px-3 transition-colors duration-300 " + (sorted === value ? "text-paper" : "text-ink hover:text-accent")}>
                {sorted === value && <motion.span layoutId="view-pill" className="absolute inset-0 -z-10 bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={"hidden gap-x-4 border-b-2 border-ink pb-2 lg:grid " + COLS + " " + fade} aria-hidden>
          <span className="colhead pl-3">No.</span>
          <span className="colhead">As found</span>
          <span className="colhead">What I built</span>
          <span className="colhead">Evidence</span>
          <span className="colhead">Status</span>
          <span />
        </div>

        <ol onMouseLeave={() => setHover(null)}>
          {register.map((row, r) => (
            <li key={row.href} className="relative">
              <span aria-hidden className={"absolute inset-0 border-b border-rule " + (r % 2 === 0 ? "bg-band/70 " : "") + fade} />
              <Link href={row.href} onMouseEnter={() => setHover(r)} onFocus={() => setHover(r)} onBlur={() => setHover(null)}
                className={"group relative grid gap-x-4 gap-y-1.5 px-3 py-4 outline-none lg:items-center lg:px-0 lg:py-[1.15rem] " + COLS}>
                {hover === r && sorted && <motion.span layoutId="row-select" className="cell-select hidden lg:block" transition={{ type: "spring", stiffness: 480, damping: 40 }} />}
                <span className={"mono num hidden pl-3 text-faint lg:block " + fade}>{String(r + 1).padStart(2, "0")}</span>
                <Cell at={LOOSE[r][0]} sorted={sorted} order={r * 3} className="text-[0.95rem] leading-snug text-mute">
                  <span className="sr-only">As found: </span>{row.found}
                </Cell>
                <Cell at={LOOSE[r][1]} sorted={sorted} order={r * 3 + 1} className="text-[1.05rem] font-semibold leading-snug">
                  <span className="sr-only">Built: </span>{row.built}
                </Cell>
                <Cell at={LOOSE[r][2]} sorted={sorted} order={r * 3 + 2} className="num text-[1.05rem] font-semibold leading-snug text-accent">
                  <span className="sr-only">Evidence: </span>{row.evidence}
                </Cell>
                <span className={"scatter-fade mt-1 block origin-left lg:mt-0 " + (sorted ? "" : "opacity-0")}
                  style={sorted ? { animation: `stamp-in 0.6s ${0.75 + r * 0.12}s var(--ease) both` } : undefined}>
                  <Stamps status={row.status} />
                </span>
                <span className={"hidden place-self-center text-mute transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:text-accent lg:block " + fade} aria-hidden>
                  <ArrowRight size={18} weight="bold" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
