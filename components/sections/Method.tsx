"use client";
import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { approach } from "@/lib/content";
import Rise from "@/components/ui/Rise";
import Reveal from "@/components/ui/Reveal";
import { usePinned } from "@/hooks/useIntroDone";

/*
 * Three column groups. On a large screen the section pins and the scroll walks
 * through them: the one in play opens wide and its heading widens with it, the
 * others fold down to their steps, the way grouped columns collapse in a sheet.
 */
export default function Method() {
  const [open, setOpen] = useState(0);
  const pin = usePinned(800);
  const wrap = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (pin) setOpen(Math.min(2, Math.floor(v * 3))); });

  const jump = (i: number) => {
    setOpen(i);
    const el = wrap.current;
    if (!pin || !el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.15) / 3) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={wrap} id="how" tabIndex={-1} className="relative outline-none" style={pin ? { height: "300vh" } : undefined}>
      <div className={pin ? "sticky top-[var(--bar)] flex h-[calc(100dvh-var(--bar)*2)] flex-col justify-center overflow-hidden" : "py-24 md:py-36"}>
        <div className="mx-auto w-full max-w-wrap px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <Rise text="Diagnose. Build. Improve." className="display text-[clamp(2.3rem,5.6vw,4.9rem)]" />
            <Reveal><p className="max-w-[44ch] text-lg text-mute lg:pb-2">{approach.intro}</p></Reveal>
          </div>

          <div className={"flex flex-col border-t-2 border-ink lg:flex-row " + (pin ? "mt-8" : "mt-14 lg:mt-20")}>
            {approach.steps.map((s, i) => {
              const on = open === i;
              return (
                <section key={s.kw} onMouseEnter={pin ? undefined : () => setOpen(i)}
                  className={"group relative min-w-0 border-b border-rule py-8 lg:py-6 transition-[flex-grow] duration-[900ms] ease-out lg:basis-0 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0 " +
                    (on ? "lg:grow-[2.6]" : "lg:grow")}>
                  <span aria-hidden className={"absolute inset-x-0 -top-0.5 hidden h-1 origin-left bg-accent transition-transform duration-[900ms] ease-out lg:block " + (on ? "scale-x-100" : "scale-x-0")} />
                  <h3 className="text-[clamp(2.4rem,4.6vw,4.4rem)] leading-none tracking-[-0.03em]">
                    <button type="button" onFocus={() => setOpen(i)} onClick={() => jump(i)} aria-expanded={on}
                      className={"cursor-pointer text-left transition-[font-stretch,font-weight,color] duration-[900ms] ease-out [font-stretch:112%] [font-weight:680] " +
                        (on ? "lg:text-ink lg:[font-stretch:125%] lg:[font-weight:740]" : "lg:text-faint lg:[font-stretch:62%] lg:[font-weight:520]")}>
                      {s.kw}
                    </button>
                  </h3>
                  <p className="mt-3 text-lg font-semibold">{s.h}</p>

                  <ol className="mt-6">
                    {s.flow.map((f, k) => (
                      <li key={f} className="flex items-baseline gap-3 border-t border-rule py-2.5 text-[0.98rem]">
                        <span className="mono num text-faint">{k + 1}</span>
                        <span className="min-w-0 lg:truncate">{f}</span>
                      </li>
                    ))}
                  </ol>

                  <div className={"grid transition-[grid-template-rows,opacity] duration-[900ms] ease-out " + (on ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0")}>
                    <div className="overflow-hidden">
                      <p className="max-w-[52ch] pt-5 text-mute">{s.p}</p>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
