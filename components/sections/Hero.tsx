"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { animate, createDraggable, createSpring, utils, type Draggable } from "animejs";
import { ArrowDown, ArrowRight, FileText, HandGrabbing } from "@phosphor-icons/react";
import Stamps from "@/components/ui/Stamp";
import CellField from "@/components/ui/CellField";
import { useIntroDone } from "@/hooks/useIntroDone";
import { hero, meta, register } from "@/lib/content";

/*
 * The hero is the claim, demonstrated, and you can put your hands on it.
 * Four real problems arrive as loose fragments. They can be picked up and thrown
 * around (anime.js draggables); "Structured" springs each one into its cell:
 * as found, what was built, the evidence, the status.
 */

/* Where each fragment lies before it is structured: [x in vw, y in px, rotation]. */
const LOOSE: [number, number, number][] = [
  [-5, 34, -6], [8, -58, 4], [-12, 26, 9],
  [11, -28, 5], [-8, 52, -8], [6, -16, -4],
  [-9, -46, 7], [12, 30, -5], [-4, 62, 7],
  [7, -78, -9], [-11, -24, 4], [9, -54, -7],
];
const COLS = "lg:grid-cols-[3rem_minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_17rem_3rem]";

export default function Hero() {
  const [sorted, setSorted] = useState(false);
  const [armed, setArmed] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const go = useIntroDone();
  const zone = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const drags = useRef<(Draggable | null)[]>([]);
  const touched = useRef(false);
  const still = useRef(false);

  const frags = () => Array.from(list.current?.querySelectorAll<HTMLElement>(".frag") ?? []);

  /* Move every fragment, through its draggable when it has one so the two never disagree. */
  const place = useCallback((loose: boolean, instant = false) => {
    const ease = createSpring({ stiffness: 115, damping: 13, mass: 0.9 });
    frags().forEach((el, i) => {
      const [vx, dy, r] = loose ? LOOSE[i] : [0, 0, 0];
      /* On narrow screens the rows sit right under the caption, so keep fragments from flying up into it. */
      const y = dy < 0 && window.innerWidth < 1024 ? dy * 0.2 : dy;
      const x = (vx * window.innerWidth) / 100;
      const d = drags.current[i];
      if (instant) {
        if (d) { d.setX(x, true); d.setY(y, true); } else utils.set(el, { translateX: x, translateY: y });
        utils.set(el, { rotate: r });
        return;
      }
      const delay = loose ? i * 18 : i * 38;
      if (d) animate(d, { x, y, ease, delay }); else animate(el, { translateX: x, translateY: y, ease, delay });
      animate(el, { rotate: r, ease, delay });
    });
  }, []);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still.current) { setSorted(true); setArmed(true); return; }
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let top = 10;
    drags.current = frags().map((el) => fine ? createDraggable(el, {
      container: zone.current as HTMLElement, containerPadding: 12, containerFriction: 0.85,
      releaseStiffness: 90, releaseDamping: 12, cursor: { onHover: "grab", onGrab: "grabbing" },
      onGrab: () => { touched.current = true; el.style.zIndex = String(++top); },
    }) : null);
    drags.current.forEach((d) => d?.disable());
    place(true, true);
    setArmed(true);
    const all = drags.current;
    return () => { all.forEach((d) => d?.revert()); };
  }, [place]);

  /* Let them lie loose for a moment. If nobody picks one up, structure them. */
  useEffect(() => {
    if (!go || still.current) return;
    drags.current.forEach((d) => d?.enable());
    const id = window.setTimeout(() => { if (!touched.current) structure(true); }, 2600);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);

  const structure = (on: boolean) => {
    setSorted(on);
    if (still.current) return;
    touched.current = true;
    drags.current.forEach((d) => (on ? d?.disable() : d?.enable()));
    place(!on);
  };

  const fade = "scatter-fade transition-opacity duration-700 ease-out " + (sorted ? "opacity-100" : "opacity-0");

  return (
    <section ref={zone} id="top" tabIndex={-1} className="relative flex min-h-[calc(100dvh-var(--bar)*2)] flex-col justify-between overflow-hidden outline-none">
      <CellField />
      <div className="relative mx-auto grid w-full max-w-wrap gap-8 px-4 pt-10 md:px-6 md:pt-14 lg:grid-cols-12 lg:gap-6">
        <h1 className="display text-[clamp(2.5rem,5.75vw,5.25rem)] lg:col-span-9">
          {hero.headline.map((line, i) => (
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
          <p className="flex max-w-[34ch] items-center gap-2 text-sm leading-snug text-mute md:max-w-none" aria-live="polite">
            {sorted ? "Four problems, as I found them and as I left them." : (
              <><HandGrabbing size={17} weight="bold" className="hidden shrink-0 text-accent lg:block" aria-hidden /> This is how they arrived. <span className="hidden lg:inline">Pick one up, throw it, then structure them.</span></>
            )}
          </p>
          <div role="group" aria-label="Register view" className="relative flex shrink-0 border border-ink bg-paper text-sm font-semibold">
            {[["As found", false], ["Structured", true]].map(([label, value]) => (
              <button key={String(label)} type="button" aria-pressed={sorted === value} onClick={() => structure(value as boolean)}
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

        <ol ref={list} onMouseLeave={() => setHover(null)}>
          {register.map((row, r) => (
            <li key={row.href} className="relative">
              <span aria-hidden className={"absolute inset-0 border-b border-rule " + (r % 2 === 0 ? "bg-band/70 " : "") + fade} />
              <Link href={row.href} draggable={false} onDragStart={(e) => e.preventDefault()}
                onClick={(e) => { if (!sorted) e.preventDefault(); }}
                onMouseEnter={() => setHover(r)} onFocus={() => setHover(r)} onBlur={() => setHover(null)}
                className={"group relative grid gap-x-4 gap-y-1.5 px-3 py-4 outline-none lg:items-center lg:px-0 lg:py-[1.15rem] " + COLS + (sorted ? "" : " cursor-default")}>
                {hover === r && sorted && <motion.span layoutId="row-select" className="cell-select hidden lg:block" transition={{ type: "spring", stiffness: 480, damping: 40 }} />}
                <span className={"mono num hidden pl-3 text-faint lg:block " + fade}>{String(r + 1).padStart(2, "0")}</span>
                {([["As found", row.found, "text-[0.95rem] text-mute"], ["Built", row.built, "text-[1.05rem] font-semibold"], ["Evidence", row.evidence, "num text-[1.05rem] font-semibold text-accent"]] as const).map(([k, v, cls]) => (
                  <span key={k} className={"frag relative block w-fit select-none leading-snug transition-opacity duration-300 will-change-transform " + cls + (armed ? "" : " opacity-0") + (sorted ? "" : " lg:bg-paper/80 lg:px-1.5 lg:py-0.5")}>
                    <span className="sr-only">{k}: </span>{v}
                  </span>
                ))}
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
