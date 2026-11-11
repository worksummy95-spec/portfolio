"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Reveal from "@/components/ui/Reveal";
import { builds } from "@/lib/content";

/* Real screenshots of real apps, on a rail you can drag, swipe or step through. */
export default function Builds() {
  const rail = useRef<HTMLOListElement>(null);
  const step = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 600) + 24), behavior: "smooth" });
  };

  return (
    <section id="builds" tabIndex={-1} className="py-24 outline-none md:py-36">
      <div className="mx-auto flex max-w-wrap flex-wrap items-end justify-between gap-6 px-4 md:px-6">
        <Reveal>
          <h2 className="display text-[clamp(2.1rem,5.2vw,4.4rem)]">Things I built</h2>
          <p className="prose-measure mt-6 text-lg text-mute md:text-xl">
            Four personal projects, built to learn how products behave once they are real. Screens show sample data.
          </p>
        </Reveal>
        <div className="flex">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="btn w-12 justify-center px-0"><ArrowLeft size={18} weight="bold" /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next project" className="btn -ml-[1.5px] w-12 justify-center px-0"><ArrowRight size={18} weight="bold" /></button>
        </div>
      </div>

      <ol ref={rail} tabIndex={0} aria-label="Projects"
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-4 px-4 pb-4 md:scroll-px-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] md:px-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] lg:mt-16">
        {builds.map((b) => {
          return (
            <li key={b.name} className="w-[min(86vw,860px)] shrink-0 snap-start">
              <figure className="relative">
                <div className="group relative aspect-[16/10] overflow-hidden border border-rule bg-sheet shadow-[var(--shadow)]">
                  <Image src={b.cover} alt={b.shots[0].alt} fill sizes="(max-width: 1000px) 86vw, 860px"
                    className="object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]" />
                </div>
              </figure>
              <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
                <div>
                  <h3 className="title text-[clamp(1.7rem,2.6vw,2.25rem)]">{b.name}</h3>
                  <p className="colhead mt-1.5">{b.kind.replace(" · ", ", ")}</p>
                  <p className="mt-4 max-w-[58ch] text-mute">{b.line}</p>
                  <p className="mt-3 text-[0.95rem] font-medium">{b.features.join(", ")}</p>
                </div>
                {b.url ? (
                  <a href={b.url} target="_blank" rel="noreferrer" className="btn w-fit">Open {b.name} <ArrowUpRight size={16} weight="bold" aria-hidden /></a>
                ) : (
                  <p className="flex h-12 w-fit items-center border-[1.5px] border-dashed border-rule px-4 text-[0.95rem] font-medium text-mute">Demo on request</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
