"use client";
import { ArrowRight } from "@phosphor-icons/react";
import type { Block, Img } from "@/lib/content";
import Reveal from "./Reveal";
import Shot from "./Shot";
import SocialWall from "./SocialWall";
import Stamps from "./Stamp";

function Sequence({ items }: { items: { label: string; on?: boolean }[] }) {
  return (
    <ol className="flex flex-wrap items-stretch gap-y-2">
      {items.map((it, i) => (
        <li key={it.label} className="flex items-center">
          <span className={"flex h-11 items-center border-[1.5px] px-3.5 text-[0.95rem] font-semibold " + (it.on ? "border-accent bg-accent text-onaccent" : "border-rule text-ink")}>
            {it.label}
          </span>
          {i < items.length - 1 && <ArrowRight size={14} weight="bold" className="mx-1.5 shrink-0 text-faint" aria-hidden />}
        </li>
      ))}
    </ol>
  );
}

function Rows({ items }: { items: string[] }) {
  return (
    <ol className={"border-t-2 border-ink " + (items.length > 5 ? "gap-x-8 sm:columns-2" : "max-w-2xl")}>
      {items.map((it, i) => (
        <li key={it} className="flex break-inside-avoid items-baseline gap-4 border-b border-rule py-3">
          <span className="mono num text-faint">{String(i + 1).padStart(2, "0")}</span>
          <span className="font-medium">{it.replace(" → ", ": ")}</span>
        </li>
      ))}
    </ol>
  );
}

/* Bar widths for a before/after pair, as a share of the larger value. Null when either side is not a plain number. */
const pair = (from?: string, to?: string): [number, number] | null => {
  if (!from || !to || /[a-z+–-]/i.test(from + to.replace(/%$/, ""))) return null;
  const a = parseFloat(from.replace(/[,%]/g, "")), b = parseFloat(to.replace(/[,%]/g, ""));
  if (!isFinite(a) || !isFinite(b) || !a || !b) return null;
  const max = Math.max(a, b);
  return [(a / max) * 100, (b / max) * 100];
};

const wallSpan = (size?: string) =>
  size === "big" ? "md:col-span-2 md:row-span-2" : size === "tall" ? "md:row-span-2" : size === "wide" ? "md:col-span-2" : "";
const wallRatio = (size?: string) => (size === "tall" ? "3/4" : size === "big" ? "1/1" : "4/3");

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-10 md:gap-14">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "statement":
            return (
              <Reveal key={i}>
                <p className="title max-w-[24ch] text-[clamp(1.8rem,3.7vw,3.3rem)]">
                  {b.text}{b.em && <span className="text-accent [font-stretch:118%]">{b.em}</span>}
                </p>
              </Reveal>
            );
          case "para":
            return <Reveal key={i}><p className="prose-measure text-lg text-mute md:text-[1.2rem]">{b.text}</p></Reveal>;
          case "heading":
            return <Reveal key={i}><h3 className="title max-w-[34ch] text-[clamp(1.4rem,2.3vw,1.95rem)]">{b.text.replace(/ → /g, " to ")}</h3></Reveal>;
          case "sequence":
            return <Reveal key={i}><Sequence items={b.items} /></Reveal>;
          case "stack":
            return <Reveal key={i}><Rows items={b.items} /></Reveal>;
          case "image":
            return <Shot key={i} img={b.img} className={b.full ? "w-full" : "max-w-4xl"} sizes={b.full ? "100vw" : "80vw"} />;
          case "split":
            return (
              <div key={i} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className={b.reverse ? "md:order-2" : ""}><Shot img={b.img} sizes="(max-width:768px) 100vw, 40vw" /></div>
                <Reveal className={b.reverse ? "md:order-1" : ""}>
                  {b.heading && <h3 className="title text-[clamp(1.4rem,2.3vw,1.95rem)]">{b.heading}</h3>}
                  {b.para && <p className="mt-5 text-lg text-mute">{b.para.replace(/ · /g, ", ")}</p>}
                </Reveal>
              </div>
            );
          case "pair":
            return (
              <div key={i} className="grid gap-6 md:grid-cols-2">
                <Shot img={b.a} sizes="(max-width:768px) 100vw, 40vw" />
                <Shot img={b.b} sizes="(max-width:768px) 100vw, 40vw" />
              </div>
            );
          case "wall":
            return (
              <div key={i}>
                {b.title && <Reveal><h3 className="title mb-6 text-[clamp(1.4rem,2.3vw,1.95rem)]">{b.title}</h3></Reveal>}
                <div className="grid grid-cols-2 gap-4 [grid-auto-flow:dense] md:grid-cols-3 md:gap-5">
                  {b.items.map((it: Img & { size?: string }, k) => (
                    <div key={k} className={wallSpan(it.size)}><Shot img={{ ...it, ratio: wallRatio(it.size) }} sizes="(max-width:768px) 50vw, 40vw" /></div>
                  ))}
                </div>
              </div>
            );
          case "essay":
            return (
              <div key={i} className="grid grid-cols-2 gap-4 md:gap-5">
                {b.items.map((it, k) => (
                  <div key={k} className={k === 0 ? "col-span-2" : ""}><Shot img={{ ...it, ratio: k === 0 ? "16/9" : "4/3" }} /></div>
                ))}
              </div>
            );
          case "gallery":
            return (
              <div key={i}>
                {b.title && <Reveal><h3 className="title mb-6 text-[clamp(1.4rem,2.3vw,1.95rem)]">{b.title}</h3></Reveal>}
                <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-3 md:gap-5">
                  {b.items.map((it, k) => <Shot key={k} img={it} sizes="(max-width:768px) 50vw, 30vw" />)}
                </div>
              </div>
            );
          case "metrics":
            return (
              <Reveal key={i}>
                <dl className="border-t-2 border-ink">
                  {b.items.map((m, k) => (
                    <div key={m.label} className={"grid grid-cols-2 items-baseline gap-x-6 gap-y-1 border-b border-rule px-3 py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.3fr)_6rem] " + (k % 2 === 0 ? "bg-band/70" : "")}>
                      <dt className="col-span-2 text-lg font-semibold md:col-span-1">{m.label}</dt>
                      <dd className="num text-lg text-mute">
                        {m.from ? <>{m.from} <ArrowRight size={14} weight="bold" className="ml-1 inline text-faint" aria-label="to" /></> : <span className="sr-only">No baseline shown</span>}
                      </dd>
                      <dd className="display num text-[clamp(2.2rem,4.6vw,3.75rem)] text-accent">{m.to}</dd>
                      <dd className="num col-span-2 font-semibold md:col-span-1 md:text-right">{m.delta}</dd>
                      {pair(m.from, m.to) && (
                        <dd aria-hidden className="col-span-full mt-2 flex flex-col gap-[2px]">
                          <span className="mark-before block h-2.5" style={{ width: `${pair(m.from, m.to)![0]}%`, minWidth: 3 }} />
                          <span className="mark-after block h-2.5" style={{ width: `${pair(m.from, m.to)![1]}%` }} />
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>
                {b.note && <p className="mt-4 max-w-2xl text-sm text-mute">{b.note}</p>}
              </Reveal>
            );
          case "social":
            return <SocialWall key={i} posts={b.posts} title={b.title} />;
          case "decision":
            return (
              <Reveal key={i}>
                <aside className="relative max-w-3xl bg-sheet p-6 md:p-9" aria-label="Key decision">
                  <span aria-hidden className="cell-select" />
                  <p className="colhead !text-accent">The decision</p>
                  <p className="title mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)]">{b.h}</p>
                  <p className="mt-4 text-lg text-mute">{b.p}</p>
                </aside>
              </Reveal>
            );
          case "status":
            return (
              <Reveal key={i}>
                <ul className="max-w-3xl border-t-2 border-ink">
                  {b.items.map((s) => (
                    <li key={s.item} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule py-4">
                      <span className="min-w-0">
                        <span className="block font-semibold">{s.item.replace(" · ", ": ")}</span>
                        {s.note && <span className="mt-0.5 block text-sm text-mute">{s.note.replace(" · ", ", ")}</span>}
                      </span>
                      <Stamps status={s.status} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
