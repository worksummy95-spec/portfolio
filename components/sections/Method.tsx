"use client";
import { useState } from "react";
import { approach } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

/*
 * Three column groups. The one in use opens wide and its heading widens with it;
 * the other two fold down to their steps, the way grouped columns collapse in a sheet.
 */
export default function Method() {
  const [open, setOpen] = useState(0);
  return (
    <section id="how" tabIndex={-1} className="mx-auto max-w-wrap px-4 py-24 outline-none md:px-6 md:py-36">
      <Reveal>
        <h2 className="display text-[clamp(2.1rem,5.2vw,4.4rem)]">Diagnose. Build. Improve.</h2>
        <p className="prose-measure mt-6 text-lg text-mute md:text-xl">{approach.intro}</p>
      </Reveal>

      <div className="mt-14 flex flex-col border-t-2 border-ink lg:mt-20 lg:flex-row">
        {approach.steps.map((s, i) => {
          const on = open === i;
          return (
            <section key={s.kw} onMouseEnter={() => setOpen(i)}
              className={"group relative min-w-0 border-b border-rule py-8 transition-[flex-grow,background-color] duration-700 ease-out lg:basis-0 lg:border-b-0 lg:border-l lg:px-6 lg:py-8 lg:first:border-l-0 lg:first:pl-0 " +
                (on ? "lg:grow-[2.4]" : "lg:grow")}>
              <span aria-hidden className={"absolute inset-x-0 -top-0.5 hidden h-1 origin-left bg-accent transition-transform duration-700 ease-out lg:block " + (on ? "scale-x-100" : "scale-x-0")} />
              <h3 className="text-[clamp(2.2rem,4.4vw,4rem)] leading-none tracking-[-0.03em]">
                <button type="button" onFocus={() => setOpen(i)} onClick={() => setOpen(i)} aria-expanded={on}
                  className={"cursor-pointer text-left transition-[font-stretch,font-weight,color] duration-700 ease-out [font-stretch:112%] [font-weight:680] " +
                    (on ? "lg:text-ink lg:[font-stretch:125%] lg:[font-weight:720]" : "lg:text-faint lg:[font-stretch:62%] lg:[font-weight:560]")}>
                  {s.kw}
                </button>
              </h3>
              <p className="mt-3 text-lg font-semibold">{s.h}</p>

              <ol className="mt-7">
                {s.flow.map((f, k) => (
                  <li key={f} className="flex items-baseline gap-3 border-t border-rule py-2.5 text-[0.98rem]">
                    <span className="mono num text-faint">{k + 1}</span>
                    <span className="min-w-0">{f}</span>
                  </li>
                ))}
              </ol>

              <div className={"grid transition-[grid-template-rows,opacity] duration-700 ease-out " + (on ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0")}>
                <div className="overflow-hidden">
                  <p className="max-w-[52ch] pt-6 text-mute">{s.p}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
