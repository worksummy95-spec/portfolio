"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Stamps from "@/components/ui/Stamp";
import Reveal from "@/components/ui/Reveal";
import Rise from "@/components/ui/Rise";
import { governanceLayer, systems } from "@/lib/content";

/* A selection walks the chain, one node at a time, while the system is on screen. */
function Chain({ nodes, name, offset }: { nodes: string[]; name: string; offset: number }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => setAt((n) => (n + 1) % nodes.length), 1100);
    }, offset);
    return () => { window.clearTimeout(start); window.clearInterval(id); };
  }, [inView, nodes.length, offset]);

  return (
    <ol ref={ref} aria-label={`${name}: flow`} className="flex flex-wrap items-stretch gap-y-2">
      {nodes.map((n, i) => (
        <li key={n} className="flex items-center">
          <span className={"relative flex h-12 items-center border border-rule px-3.5 text-[0.95rem] font-medium transition-colors duration-500 md:h-14 md:px-4 " + (i === at ? "bg-sheet text-ink" : "text-mute")}>
            {i === at && <motion.span layoutId={`chain-${name}`} className="cell-select" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
            {n}
          </span>
          {i < nodes.length - 1 && <ArrowRight size={14} weight="bold" className="mx-1.5 shrink-0 text-faint md:mx-2" aria-hidden />}
        </li>
      ))}
    </ol>
  );
}

export default function Systems() {
  return (
    <section id="systems" tabIndex={-1} className="mx-auto max-w-wrap px-4 py-24 outline-none md:px-6 md:py-36">
      <Reveal>
        <Rise text="Operating systems" className="display text-[clamp(2.3rem,6.4vw,5.6rem)]" />
        <p className="prose-measure mt-6 text-lg text-mute md:text-xl">
          When a process repeats, I build the operating model for it. Three of them, each at a different stage.
        </p>
      </Reveal>

      <div className="mt-14 border-t-2 border-ink lg:mt-20">
        {systems.map((s, i) => (
          <Reveal key={s.name} as="section" className="grid gap-8 border-b border-rule py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
            <div className="lg:col-span-4">
              <h3 className="display text-[clamp(2rem,3.6vw,3.25rem)]">{s.name}</h3>
              <p className="mt-2 font-semibold">{s.full}</p>
              <Stamps status={s.status} className="mt-5" />
            </div>
            <div className="lg:col-span-8">
              <Chain nodes={s.nodes} name={s.name} offset={i * 350} />
              <p className="prose-measure mt-7 text-mute">{s.p}</p>
              <p className="mono mt-4 text-faint">{s.note}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h3 className="title text-2xl">The governance layer around them</h3>
        </div>
        <ul className="grid sm:grid-cols-2 lg:col-span-8">
          {governanceLayer.map((g) => {
            const inner = (
              <>
                <span className="flex items-center gap-2 font-semibold">
                  {g.name}
                  {g.href && <ArrowUpRight size={15} weight="bold" className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
                </span>
                <Stamps status={g.status} />
              </>
            );
            const cls = "group flex items-center justify-between gap-4 border-t border-rule py-3.5 sm:odd:mr-4 sm:even:ml-4";
            return (
              <li key={g.name}>
                {g.href ? <Link href={g.href} className={cls + " transition-colors hover:text-accent"}>{inner}</Link> : <div className={cls}>{inner}</div>}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
