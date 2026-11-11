"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Rise from "@/components/ui/Rise";
import { builds } from "@/lib/content";
import { usePinned } from "@/hooks/useIntroDone";

/*
 * Real screenshots of real apps. On a large screen the section pins and the
 * vertical scroll pans the row sideways; on a phone it is a rail you swipe.
 */
export default function Builds() {
  const pin = usePinned(700);
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 }), [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const el = track.current;
    if (!pin || !el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [pin]);

  const step = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * ((el.querySelector("li:nth-child(2)")?.clientWidth ?? 600) + 32), behavior: "smooth" });
  };

  const pad = "px-4 md:px-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]";
  return (
    <section ref={wrap} id="builds" tabIndex={-1} className="relative outline-none" style={pin ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={pin ? "sticky top-[var(--bar)] flex h-[calc(100dvh-var(--bar)*2)] flex-col justify-center overflow-hidden" : "py-24 md:py-36"}>
        <motion.ol ref={track} style={pin ? { x } : undefined} tabIndex={pin ? -1 : 0} aria-label="Projects"
          className={"flex gap-8 " + pad + " " + (pin ? "w-max will-change-transform" : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-4 pb-4")}>
          <li className={"flex shrink-0 flex-col justify-between gap-8 " + (pin ? "w-[30rem]" : "w-[min(86vw,30rem)] snap-start")}>
            <div>
              <Rise text="Things I built" className="display text-[clamp(2.3rem,6.4vw,5.6rem)]" />
              <p className="mt-6 max-w-[36ch] text-lg text-mute">Four personal projects, built to learn how products behave once they are real. Screens show sample data.</p>
            </div>
            {pin ? (
              <p className="flex items-center gap-3 text-sm font-semibold">Keep scrolling <ArrowRight size={16} weight="bold" aria-hidden /></p>
            ) : (
              <div className="flex">
                <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="btn w-12 justify-center px-0"><ArrowLeft size={18} weight="bold" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next project" className="btn -ml-[1.5px] w-12 justify-center px-0"><ArrowRight size={18} weight="bold" /></button>
              </div>
            )}
          </li>
          {builds.map((b, i) => (
            <li key={b.name} className={"shrink-0 " + (pin ? "w-[min(54rem,calc((100dvh-var(--bar)*2-17rem)*1.6))]" : "w-[min(86vw,860px)] snap-start")}>
              <div className="group relative aspect-[16/10] overflow-hidden border border-rule bg-sheet shadow-[var(--shadow)]">
                <Image src={b.cover} alt={b.shots[0].alt} fill sizes="(max-width: 1000px) 86vw, 860px" priority={i === 0}
                  className="object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]" />
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
                <div>
                  <h3 className="title flex flex-wrap items-baseline gap-x-4 text-[clamp(1.7rem,2.6vw,2.25rem)]">
                    {b.name} <span className="colhead">{b.kind.replace(" · ", ", ")}</span>
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-mute">{b.line}</p>
                  <p className="mt-2 text-[0.95rem] font-medium">{b.features.join(", ")}</p>
                </div>
                {b.url ? (
                  <a href={b.url} target="_blank" rel="noreferrer" className="btn w-fit">Open {b.name} <ArrowUpRight size={16} weight="bold" aria-hidden /></a>
                ) : (
                  <p className="flex h-12 w-fit items-center border-[1.5px] border-dashed border-rule px-4 text-[0.95rem] font-medium text-mute">Demo on request</p>
                )}
              </div>
            </li>
          ))}
        </motion.ol>
        {pin && <motion.span aria-hidden style={{ scaleX: bar }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-accent" />}
      </div>
    </section>
  );
}
