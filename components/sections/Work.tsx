"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import Stamps from "@/components/ui/Stamp";
import Rise from "@/components/ui/Rise";
import Reveal from "@/components/ui/Reveal";
import { cases, work } from "@/lib/content";

const statusOf = (slug: string) => cases.find((c) => c.slug === slug)?.status ?? "";

/* The card that follows the cursor: the one fact that best proves the case under it. */
function Proof({ w }: { w: (typeof work)[number] }) {
  return (
    <div className="flex min-h-[17rem] w-[23rem] flex-col justify-between bg-field p-6 text-onfield shadow-[var(--shadow)]">
      {w.visual ? (
        <div className="relative aspect-[2/1] overflow-hidden">
          <Image src={w.visual.src} alt="" fill sizes="368px" className="object-cover" />
        </div>
      ) : <p className="mono opacity-80">{`=CASE("${w.n}")`}</p>}
      {w.metric ? (
        <div className="mt-4">
          <p className={"display num " + (w.visual ? "text-[3.25rem]" : "text-[5.75rem]")}>{w.metric.value}</p>
          <p className="mt-1 text-lg font-semibold leading-snug">{w.metric.label}</p>
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-1">
          {w.proof.split(" · ").map((line) => <li key={line} className="title text-[1.9rem]">{line}</li>)}
        </ul>
      )}
      <p className="mt-5 flex items-center gap-2 border-t border-onfield/40 pt-3 text-sm font-semibold">
        Open case {w.n} <ArrowRight size={15} weight="bold" aria-hidden />
      </p>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 240, damping: 26, mass: 0.6 });
  const rotate = useTransform(useVelocity(sx), [-1800, 1800], [-12, 12], { clamp: true });

  const enter = (i: number) => { setActive(i); setShown(i); };

  return (
    <section id="work" tabIndex={-1} className="mx-auto max-w-wrap px-4 py-24 outline-none md:px-6 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <Rise text="Selected work" className="display text-[clamp(2.3rem,6.4vw,5.6rem)]" />
        <Reveal><p className="max-w-[40ch] text-lg text-mute lg:pb-2">Six cases. Each one says what was built, what was measured, and what is still a plan.</p></Reveal>
      </div>

      <ol className="mt-14 border-t-2 border-ink lg:mt-20"
        onMouseMove={(e) => { x.set(e.clientX + 28); y.set(e.clientY - 150); }}
        onMouseLeave={() => setActive(null)}>
        {work.map((item, i) => {
          const dim = active !== null && active !== i;
          return (
            <Reveal as="li" key={item.slug} i={i * 0.6} className="relative border-b border-rule">
              {active === i && <motion.span layoutId="work-select" className="cell-select hidden lg:block" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
              <Link href={`/work/${item.slug}`} onMouseEnter={() => enter(i)} onFocus={() => enter(i)} onBlur={() => setActive(null)}
                className="group relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2 py-6 outline-none lg:grid-cols-[4rem_minmax(0,1fr)_19rem_15.5rem] lg:items-center lg:gap-x-6 lg:px-4 lg:py-8">
                <span className={"mono num pt-1.5 text-faint transition-opacity duration-500 lg:pt-0 " + (dim ? "lg:opacity-40" : "")}>{item.n}</span>
                <span className={"title text-[clamp(1.5rem,3.7vw,3.5rem)] transition-[font-stretch,opacity,transform] duration-700 ease-out " +
                  (active === i ? "lg:translate-x-3 lg:[font-stretch:122%]" : dim ? "lg:opacity-30 lg:[font-stretch:80%]" : "lg:[font-stretch:96%]")}>
                  {item.title}
                </span>
                <span className={"hidden text-[0.95rem] leading-snug text-mute transition-opacity duration-500 lg:block " + (dim ? "opacity-30" : "")}>{item.desc}</span>
                <span className={"hidden justify-self-end transition-opacity duration-500 lg:block " + (dim ? "opacity-30" : "")}><Stamps status={statusOf(item.slug)} className="justify-end" /></span>

                {/* Small screens read each case in place. */}
                <span className="col-start-2 mt-3 block lg:hidden">
                  <span className="block text-mute">{item.desc}</span>
                  <span className="num mt-3 block font-semibold text-accent">{item.proof.split(" · ")[0]}</span>
                  <Stamps status={statusOf(item.slug)} className="mt-3" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ol>

      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 hidden origin-top-left lg:block"
        style={{ x: sx, y: sy, rotate }}
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: active !== null ? 1 : 0.3, opacity: active !== null ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}>
        <Proof w={work[shown]} />
      </motion.div>
    </section>
  );
}
