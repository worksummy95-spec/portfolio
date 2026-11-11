"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { pov } from "@/lib/content";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }} className="scatter-fade">{children} </motion.span>;
}

/* The one field of solid ink on the page. The statement inks itself in, word by word, as it is scrolled. */
export default function Pov() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const first = pov.statement[0].split(" "), second = pov.statement[1].split(" ");
  const total = first.length + second.length;
  const range = (i: number): [number, number] => [i / total, Math.min(1, (i + 1.5) / total)];

  return (
    <section aria-labelledby="pov-h" className="bg-field text-onfield selection:bg-onfield selection:text-field">
      <div className="mx-auto max-w-wrap px-4 py-28 md:px-6 md:py-48">
        <h2 ref={ref} id="pov-h" aria-label={pov.statement.join(" ")} className="display max-w-[21ch] text-[clamp(2.3rem,6.6vw,6rem)]">
          <span aria-hidden>
            {first.map((w, i) => <Word key={i} progress={scrollYProgress} range={range(i)}>{w}</Word>)}
            <span className="mt-[0.3em] block [font-stretch:86%] [font-weight:460]">
              {second.map((w, i) => <Word key={i} progress={scrollYProgress} range={range(first.length + i)}>{w}</Word>)}
            </span>
          </span>
        </h2>
        <ol className="mt-20 border-t-2 border-onfield md:mt-28">
          {pov.principles.map((p, i) => (
            <Reveal key={p.h} as="li" i={i} className="grid gap-x-8 gap-y-2 border-b border-onfield/30 py-7 md:grid-cols-12">
              <h3 className="title text-[clamp(1.4rem,2.3vw,1.95rem)] md:col-span-5">{p.h}</h3>
              <p className="max-w-[58ch] text-onfield/85 md:col-span-7">{p.p}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
