"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import type { Case } from "@/lib/content";
import Blocks from "@/components/ui/Blocks";
import Stamps from "@/components/ui/Stamp";
import Reveal from "@/components/ui/Reveal";
import Contact from "@/components/sections/Contact";

const list = (s: string) => s.split(" · ");

export default function CaseStudy({ data }: { data: Case }) {
  return (
    <article>
      <header className="mx-auto max-w-wrap px-4 pt-10 md:px-6 md:pt-16">
        <h1 className="display max-w-[17ch] text-[clamp(2.3rem,6vw,5.4rem)]">
          {data.title.split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span className="inline-block" initial={{ y: "108%" }} animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.05 + i * 0.045, ease: [0.16, 1, 0.3, 1] }}>
                {word}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="mt-7 max-w-[46ch] text-xl leading-snug text-mute md:text-2xl"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
          {data.summary}
        </motion.p>

        {/* The case record: one row per fact about the case. */}
        <motion.dl className="mt-12 grid border-t-2 border-ink md:mt-16 lg:grid-cols-12"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55 }}>
          <div className="lg:col-span-7 lg:pr-8">
            {[
              ["Case", `${data.index}, ${data.mode}`],
              ["For", list(data.client).join(", ")],
              ["Context", data.context],
              ["My role", list(data.role).join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="colhead pt-1">{k}</dt>
                <dd className="max-w-[60ch] first-letter:uppercase">{v}</dd>
              </div>
            ))}
          </div>
          <div className="bg-band px-4 pb-6 lg:col-span-5 lg:px-6">
            <div className="grid gap-x-6 gap-y-2 border-b border-rule py-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
              <dt className="colhead pt-1">Status</dt>
              <dd><Stamps status={data.status} /></dd>
            </div>
            <div className="pt-4">
              <dt className="colhead">Evidence</dt>
              <dd>
                <ol className="mt-2">
                  {data.evidence.map((e, i) => (
                    <li key={e} className="flex items-baseline gap-3 border-t border-rule py-2.5 first:border-t-0">
                      <span className="mono num text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-medium leading-snug">{e}</span>
                    </li>
                  ))}
                </ol>
              </dd>
            </div>
          </div>
        </motion.dl>
      </header>

      <div className="mx-auto max-w-wrap px-4 md:px-6">
        {data.chapters.map((c) => (
          <section key={c.id} id={c.id} tabIndex={-1} className="grid gap-8 border-b border-rule py-16 outline-none md:py-24 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <h2 className="title text-2xl lg:sticky lg:top-[calc(var(--bar)+1.5rem)]">{c.label}</h2>
            </div>
            <div className="min-w-0 lg:col-span-9"><Blocks blocks={c.blocks} /></div>
          </section>
        ))}

        {data.notes?.length ? (
          <section aria-labelledby="notes-h" className="grid gap-4 py-12 lg:grid-cols-12 lg:gap-8">
            <h2 id="notes-h" className="colhead lg:col-span-3">Notes on the evidence</h2>
            <ul className="flex max-w-[66ch] flex-col gap-2 text-[0.95rem] text-mute lg:col-span-9">
              {data.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </section>
        ) : null}
      </div>

      <Link href={`/work/${data.next.slug}`} className="group block bg-field text-onfield">
        <Reveal className="mx-auto flex max-w-wrap items-end justify-between gap-6 px-4 py-16 md:px-6 md:py-24">
          <span>
            <span className="block text-lg font-medium opacity-80">Next case</span>
            <span className="display mt-3 block max-w-[20ch] text-[clamp(1.9rem,4.6vw,4rem)] transition-[font-stretch] duration-700 ease-out [font-stretch:100%] group-hover:[font-stretch:120%]">
              {data.next.title}
            </span>
          </span>
          <span className="grid h-14 w-14 shrink-0 place-items-center border-2 border-onfield transition-colors duration-500 group-hover:bg-onfield group-hover:text-field md:h-20 md:w-20" aria-hidden>
            <ArrowRight size={26} weight="bold" className="transition-transform duration-500 ease-out group-hover:translate-x-1" />
          </span>
        </Reveal>
      </Link>

      <Contact />
    </article>
  );
}
