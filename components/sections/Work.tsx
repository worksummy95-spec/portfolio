"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import Stamps from "@/components/ui/Stamp";
import Reveal from "@/components/ui/Reveal";
import { cases, work } from "@/lib/content";

const statusOf = (slug: string) => cases.find((c) => c.slug === slug)?.status ?? "";

function Figure({ w }: { w: (typeof work)[number] }) {
  if (w.metric) {
    return (
      <div>
        <p className="display num text-[clamp(4rem,8.5vw,7.5rem)] text-accent">{w.metric.value}</p>
        <p className="mt-2 max-w-[24ch] text-lg font-semibold leading-snug">{w.metric.label}</p>
      </div>
    );
  }
  return (
    <ul className="flex flex-col gap-1">
      {w.proof.split(" · ").map((line) => (
        <li key={line} className="title text-[clamp(1.7rem,2.9vw,2.6rem)] text-accent">{line}</li>
      ))}
    </ul>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const w = work[active];

  return (
    <section id="work" tabIndex={-1} className="mx-auto max-w-wrap px-4 py-24 outline-none md:px-6 md:py-36">
      <Reveal>
        <h2 className="display text-[clamp(2.1rem,5.2vw,4.4rem)]">Selected work</h2>
        <p className="prose-measure mt-6 text-lg text-mute md:text-xl">
          Six cases. Each one says what was built, what was measured, and what is still a plan.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <ol className="border-t-2 border-ink lg:col-span-7">
          {work.map((item, i) => {
            const on = active === i;
            return (
              <li key={item.slug} className="relative border-b border-rule">
                {on && <motion.span layoutId="work-select" className="cell-select hidden lg:block" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
                <Link href={`/work/${item.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className="group relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2 py-6 outline-none lg:grid-cols-[3.5rem_minmax(0,1fr)_6.5rem] lg:items-baseline lg:px-4 lg:py-7">
                  <span className="mono num pt-1.5 text-faint">{item.n}</span>
                  <span className={"title text-[clamp(1.45rem,2.5vw,2.15rem)] transition-[font-stretch,color] duration-500 ease-out " +
                    (on ? "lg:text-ink lg:[font-stretch:114%]" : "lg:text-mute lg:[font-stretch:86%]")}>
                    {item.title}
                  </span>
                  <span className="colhead hidden text-right lg:block">{item.mode}</span>

                  {/* Small screens read each case in place. */}
                  <span className="col-start-2 mt-3 block lg:hidden">
                    <span className="block text-mute">{item.desc}</span>
                    <span className="num mt-3 block font-semibold text-accent">{item.proof.split(" · ")[0]}</span>
                    <Stamps status={statusOf(item.slug)} className="mt-3" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        <aside className="hidden lg:col-span-5 lg:block" aria-hidden>
          <div className="sticky top-[calc(var(--bar)+1.5rem)] min-h-[31rem] border border-rule bg-sheet p-7 shadow-[var(--shadow)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={w.slug}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="flex min-h-[27.5rem] flex-col">
                <div className="flex items-start justify-between gap-4">
                  <p className="colhead">{w.client.split(" · ")[0]}</p>
                  <Stamps status={statusOf(w.slug)} className="justify-end" />
                </div>
                {w.visual ? (
                  <div className="relative mt-6 aspect-[2/1] overflow-hidden border border-rule">
                    <Image src={w.visual.src} alt="Jindal Aluminium brand guidelines cover" fill sizes="520px" className="object-cover" />
                  </div>
                ) : null}
                <div className={w.visual ? "mt-6" : "mt-10"}>
                  {w.visual && w.metric ? (
                    <p className="title num text-[2rem] text-accent">{w.metric.value} <span className="text-lg font-semibold text-ink">{w.metric.label}</span></p>
                  ) : <Figure w={w} />}
                </div>
                <p className="mt-6 max-w-[46ch] text-mute">{w.desc}</p>
                <Link href={`/work/${w.slug}`} className="btn mt-auto w-fit" tabIndex={-1}>
                  Open case {w.n} <ArrowRight size={16} weight="bold" aria-hidden />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </section>
  );
}
