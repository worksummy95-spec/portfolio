"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { animate, scrambleText } from "animejs";
import { ArrowLeft, ArrowRight, FileText, MagnifyingGlass, Moon, Sun } from "@phosphor-icons/react";
import Command from "@/components/chrome/Command";
import { cases, meta, sheets } from "@/lib/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";

/*
 * The frame of the workbook: a formula bar above, sheet tabs below.
 * On the homepage the tabs are the sections; inside a case they are its chapters.
 */
export default function Chrome() {
  const pathname = usePathname();
  const data = cases.find((c) => pathname === `/work/${c.slug}`);
  const tabs = data
    ? data.chapters.map((c) => ({ id: c.id, tab: c.label, fx: `=CASE("${data.index}").${c.label.toUpperCase().replace(/[^A-Z]+/g, "_")}` }))
    : pathname === "/" ? sheets : [];
  const active = useActiveSection(tabs.map((t) => t.id)) || tabs[0]?.id || "";
  const current = tabs.find((t) => t.id === active);
  const { theme, toggle } = useTheme();
  const fx = current?.fx ?? "=NA()";
  const name = current?.tab ?? "404";

  /* The command bar: opens from the formula bar, Cmd/Ctrl+K, or "/". */
  const [cmd, setCmd] = useState(false);
  const close = useCallback(() => setCmd(false), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setCmd((v) => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* The formula decodes itself whenever the sheet changes. */
  const fxRef = useRef<HTMLSpanElement>(null);
  const firstFx = useRef(true);
  useEffect(() => {
    const el = fxRef.current;
    if (!el) return;
    if (firstFx.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { firstFx.current = false; el.textContent = fx; return; }
    const run = animate(el, { innerHTML: scrambleText({ text: fx, chars: "A-Z0-9=()_", from: "left" }), duration: 520, ease: "outQuad", onComplete: () => { el.textContent = fx; } });
    return () => { run.cancel(); };
  }, [fx]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-bars flex h-[var(--bar)] items-stretch border-b border-rule bg-paper/90 backdrop-blur-md">
        <Link href="/" className="flex items-center px-4 max-[359px]:px-2.5 max-[359px]:text-[0.85rem] text-[0.95rem] font-semibold tracking-[-0.01em] [font-stretch:106%] md:px-6" aria-label="Sumanth Manjunath, home">
          Sumanth Manjunath
        </Link>
        <button type="button" onClick={() => setCmd(true)} aria-label="Search the portfolio (Control or Command K)"
          className="group hidden min-w-0 flex-1 cursor-text items-stretch border-l border-rule text-left transition-colors hover:bg-band md:flex">
          <span className="mono flex w-40 items-center border-r border-rule px-3 text-mute"><span className="truncate">{name}</span></span>
          <span className="flex items-center px-3 text-sm italic text-faint [font-stretch:80%]">fx</span>
          <span className="flex min-w-0 flex-1 items-center overflow-hidden"><span ref={fxRef} className="mono truncate text-ink" suppressHydrationWarning>{fx}</span></span>
          <span className="flex items-center gap-1 px-3 opacity-70 transition-opacity group-hover:opacity-100"><span className="kbd">Ctrl</span><span className="kbd">K</span></span>
        </button>
        <div className="ml-auto flex items-stretch">
          <button type="button" onClick={() => setCmd(true)} aria-label="Search the portfolio"
            className="grid w-11 place-items-center border-l border-rule text-mute transition-colors hover:bg-band hover:text-ink md:hidden">
            <MagnifyingGlass size={17} weight="bold" />
          </button>
          <button type="button" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="hidden w-11 place-items-center border-l border-rule text-mute transition-colors hover:bg-band hover:text-ink sm:grid">
            {theme === "dark" ? <Sun size={17} weight="bold" /> : <Moon size={17} weight="bold" />}
          </button>
          {/* Phones have room for one of the two: the résumé wins, the theme switch stays in the search menu. */}
          <a href={meta.resume} target="_blank" rel="noreferrer" aria-label="Open résumé (PDF)"
            className="grid w-11 place-items-center border-l border-rule text-mute transition-colors hover:bg-band hover:text-ink sm:hidden">
            <FileText size={17} weight="bold" aria-hidden />
          </a>
          <a href={meta.resume} target="_blank" rel="noreferrer"
            className="hidden items-center border-l border-rule px-4 text-sm font-medium text-mute transition-colors hover:bg-band hover:text-ink sm:flex">
            Résumé
          </a>
          <a href={"mailto:" + meta.email}
            className="flex items-center whitespace-nowrap bg-accent px-4 text-sm max-[359px]:px-2.5 font-semibold text-onaccent transition-colors hover:bg-ink hover:text-paper md:px-5">
            Email me
          </a>
        </div>
      </header>
      <Command open={cmd} onClose={close} onTheme={toggle} />

      {tabs.length > 0 && (
        <nav aria-label={data ? "Case chapters" : "Sections"}
          className="fixed inset-x-0 bottom-0 z-bars flex h-[calc(var(--bar)+env(safe-area-inset-bottom))] items-start border-t border-rule bg-band/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
          {data && (
            <Link href="/#work" className="flex h-[var(--bar)] shrink-0 items-center gap-2 border-r border-rule px-4 text-sm font-semibold transition-colors hover:bg-paper md:px-5">
              <ArrowLeft size={15} weight="bold" aria-hidden /> All work
            </Link>
          )}
          <ol className="no-scrollbar flex h-[var(--bar)] min-w-0 flex-1 items-stretch overflow-x-auto">
            {tabs.map((t) => {
              const on = t.id === active;
              return (
                <li key={t.id} className="relative shrink-0 border-r border-rule">
                  <a href={`#${t.id}`} aria-current={on ? "location" : undefined}
                    className={"relative z-10 flex h-full items-center px-4 text-sm transition-[color,font-stretch,font-weight] duration-500 ease-out md:px-5 " +
                      (on ? "font-semibold text-ink [font-stretch:108%]" : "font-medium text-mute [font-stretch:92%] hover:text-ink")}>
                    {t.tab}
                  </a>
                  {on && (
                    <motion.span layoutId="tab-select" className="absolute inset-0 border-b-[3px] border-accent bg-paper"
                      transition={{ type: "spring", stiffness: 420, damping: 38 }} />
                  )}
                </li>
              );
            })}
          </ol>
          {data && (
            <Link href={`/work/${data.next.slug}`} className="hidden h-[var(--bar)] shrink-0 items-center gap-2 border-l border-rule px-5 text-sm font-semibold transition-colors hover:bg-paper md:flex">
              Next case <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
