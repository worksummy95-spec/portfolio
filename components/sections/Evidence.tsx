"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, stagger, utils } from "animejs";
import { ArrowRight } from "@phosphor-icons/react";
import Stamps from "@/components/ui/Stamp";
import Rise from "@/components/ui/Rise";
import Reveal from "@/components/ui/Reveal";
import { evidence } from "@/lib/content";

const fmt = (n: number) => n.toLocaleString("en-IN");

/* Runs a tile's entrance once, when it scrolls into view: bars grow from the baseline, unit cells fill in a wave. */
function useDrawn<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bars = el.querySelectorAll<HTMLElement>(".bar"), units = el.querySelectorAll<HTMLElement>(".unit"), tips = el.querySelectorAll<HTMLElement>(".tip");
    const count = el.querySelector<HTMLElement>("[data-count]");
    utils.set(bars, { scaleX: 0 }); utils.set(units, { opacity: 0, scale: 0.2 }); utils.set(tips, { opacity: 0 });
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      animate(bars, { scaleX: 1, duration: 1100, ease: "outExpo", delay: stagger(90, { start: 150 }) });
      animate(tips, { opacity: 1, duration: 500, delay: stagger(90, { start: 800 }) });
      if (units.length) {
        const cols = Number(el.dataset.cols) || 1;
        animate(units, { opacity: 1, scale: 1, duration: 500, ease: "outBack", delay: stagger(units.length > 100 ? 9 : 26, { grid: [cols, Math.ceil(units.length / cols)], from: "first", start: 150 }) });
      }
      if (count) {
        const target = Number(count.dataset.count), state = { v: 0 };
        animate(state, { v: target, duration: 1400, ease: "outExpo", onUpdate: () => { count.textContent = (count.dataset.prefix ?? "") + Math.round(state.v) + (count.dataset.suffix ?? ""); } });
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Tile({ title, org, status, note, href, className = "", cols, children }:
  { title: string; org: string; status: string; note: string; href: string; className?: string; cols?: number; children: React.ReactNode }) {
  const ref = useDrawn<HTMLElement>();
  return (
    <article ref={ref} data-cols={cols} className={"flex flex-col border border-rule bg-sheet p-5 md:p-6 " + className}>
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h3 className="text-[1.08rem] font-semibold leading-snug [font-stretch:104%]">{title}</h3>
          <p className="mt-0.5 text-sm text-mute">{org}</p>
        </div>
        <Stamps status={status} />
      </header>
      <div className="my-6 flex-1">{children}</div>
      <footer className="flex items-end justify-between gap-4 border-t border-rule pt-3">
        <p className="max-w-[46ch] text-[0.82rem] leading-snug text-mute">{note}</p>
        <Link href={href} className="link flex shrink-0 items-center gap-1.5 text-sm font-semibold">Open the case <ArrowRight size={14} weight="bold" aria-hidden /></Link>
      </footer>
    </article>
  );
}

const Legend = () => (
  <p className="flex gap-5 text-[0.82rem] text-mute" aria-hidden>
    <span className="flex items-center gap-2"><span className="mark-before h-3 w-5" /> Before</span>
    <span className="flex items-center gap-2"><span className="mark-after h-3 w-5" /> After</span>
  </p>
);

function Funnel() {
  const f = evidence.funnel;
  /* Bar length is value / larger value on one shared track. Keep labels outside the track or the ratio breaks. */
  const [at, setAt] = useState<number | null>(null);
  const row = at === null ? null : f.rows[at];
  return (
    <Tile {...f} className="lg:col-span-7 lg:row-span-2">
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Legend />
          {/* The readout: what the hovered row says, in full. */}
          <p className="mono flex h-7 min-w-0 max-w-full sm:min-w-[17rem] items-center border border-rule bg-paper px-2.5 text-ink" aria-live="polite">
            {row ? `${fmt(row.from)}${row.unit} -> ${fmt(row.to)}${row.unit}  (${row.delta})` : <><span className="[@media(hover:none)]:hidden">Hover a row to read it</span><span className="hidden [@media(hover:none)]:inline">Tap a row to read it</span></>}
          </p>
        </div>
        <ol onMouseLeave={() => setAt(null)} className="flex flex-col">
          {f.rows.map((r, i) => (
            <li key={r.label} tabIndex={0} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onBlur={() => setAt(null)}
              aria-label={`${r.label}: ${fmt(r.from)}${r.unit} before, ${fmt(r.to)}${r.unit} after, ${r.delta}`}
              className={"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-t border-rule px-2 py-4 outline-none transition-colors duration-300 sm:grid-cols-[10rem_minmax(0,1fr)_5rem] " + (at === i ? "bg-band" : "")}>
              <span><span className="block font-semibold leading-snug">{r.label}</span><span className="mt-0.5 block text-[0.82rem] leading-snug text-mute">{r.sub}</span></span>
              <span className="col-span-2 flex flex-col gap-[2px] sm:order-none sm:col-span-1" aria-hidden>
                {([[r.from, "mark-before"], [r.to, "mark-after"]] as const).map(([v, cls]) => (
                  <span key={cls} className="grid grid-cols-[minmax(0,1fr)_3.25rem] items-center gap-2">
                    <span className={"bar h-[18px] origin-left " + cls} style={{ width: `${(v / r.to) * 100}%`, minWidth: 3 }} />
                    <span className="tip num text-sm tabular-nums">{fmt(v)}{r.unit}</span>
                  </span>
                ))}
              </span>
              <span className="display num row-start-1 col-start-2 text-right text-[1.6rem] sm:row-auto sm:col-auto">{r.delta}</span>
            </li>
          ))}
        </ol>
      </div>
    </Tile>
  );
}

function Traffic() {
  const t = evidence.traffic;
  return (
    <Tile {...t} className="lg:col-span-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
        <div className="flex flex-col gap-[2px]" role="img" aria-label="Indexed organic traffic: previous year 100, this year 165">
          {([[t.from, "mark-before", "Previous year"], [t.to, "mark-after", "This year"]] as const).map(([v, cls, label]) => (
            <span key={label} className="block pb-1.5">
              <span className="tip mb-1 block text-sm"><span className="num font-semibold">{v}</span> <span className="text-mute">{label}</span></span>
              <span className={"bar block h-6 origin-left " + cls} style={{ width: `${(v / t.to) * 100}%` }} />
            </span>
          ))}
        </div>
        <p className="display num text-[clamp(2.6rem,4.4vw,4rem)] leading-none" data-count="65" data-prefix="+" data-suffix="%">{t.delta}</p>
      </div>
    </Tile>
  );
}

function Response() {
  const r = evidence.response;
  const pct = (h: number) => `${(h / r.max) * 100}%`;
  return (
    <Tile {...r} className="lg:col-span-5">
      <div role="img" aria-label="Response time: more than 24 hours before, 4 to 6 hours after">
        <Legend />
        <div className="relative mt-4 flex flex-col gap-[2px]">
          <span className="flex items-center"><span className="bar mark-before h-6 w-full origin-left" /></span>
          <span className="relative block h-6">
            <span className="bar mark-after absolute inset-y-0 origin-left" style={{ left: pct(r.after[0]), width: pct(r.after[1] - r.after[0]) }} />
            <span className="tip absolute inset-y-0 flex items-center text-sm font-semibold" style={{ left: `calc(${pct(r.after[1])} + 0.5rem)` }}>4 to 6 hours</span>
          </span>
          <span className="tip absolute right-2 top-0 flex h-6 items-center bg-sheet px-1.5 text-sm font-semibold">24 hours or more</span>
        </div>
        <div className="mono relative mt-1.5 h-4 border-t border-rule text-faint" aria-hidden>
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h} className="absolute top-1" style={{ left: pct(h), transform: h === 24 ? "translateX(-100%)" : h ? "translateX(-50%)" : undefined }}>{h}h</span>
          ))}
        </div>
      </div>
    </Tile>
  );
}

function Units({ data, cols, className }: { data: { title: string; org: string; status: string; note: string; href: string; count: number }; cols: number; className: string }) {
  return (
    <Tile {...data} cols={cols} className={className}>
      <div className="flex h-full flex-col justify-between gap-5">
        <p className="display num text-[clamp(2.6rem,4.4vw,4rem)] leading-none" data-count={data.count}>{data.count}</p>
        <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }} role="img" aria-label={`${data.count} units, one cell each`}>
          {Array.from({ length: data.count }).map((_, i) => <span key={i} className="unit mark-after aspect-square" />)}
        </div>
      </div>
    </Tile>
  );
}

function Trackers() {
  const t = evidence.trackers;
  return (
    <Tile {...t} cols={3} className="lg:col-span-4">
      <div className="flex h-full flex-col justify-between gap-5">
        <p className="display num text-[clamp(2.6rem,4.4vw,4rem)] leading-none" data-count={t.items.length}>{t.items.length}</p>
        <ol className="grid grid-cols-3 gap-[2px]">
          {t.items.map((item, i) => (
            <li key={item} className="unit flex min-h-[4.25rem] flex-col justify-between border border-accent p-2 text-[0.8rem] font-medium leading-tight">
              <span className="mono text-faint">{String(i + 1).padStart(2, "0")}</span>{item}
            </li>
          ))}
        </ol>
      </div>
    </Tile>
  );
}

export default function Evidence() {
  return (
    <section id="evidence" tabIndex={-1} className="mx-auto max-w-wrap px-4 py-24 outline-none md:px-6 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <Rise text="Measured, not claimed." className="display text-[clamp(2.3rem,6.4vw,5.6rem)]" />
        <Reveal><p className="max-w-[40ch] text-lg text-mute lg:pb-2">The numbers the cases report, given a shape. Nothing here is new, and nothing is credited to a single cause.</p></Reveal>
      </div>
      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-4 lg:mt-20 lg:grid-cols-12">
        <Funnel />
        <Traffic />
        <Response />
        <Units data={evidence.uat} cols={17} className="lg:col-span-4" />
        <Units data={evidence.locations} cols={27} className="lg:col-span-4" />
        <Trackers />
      </div>
    </section>
  );
}
