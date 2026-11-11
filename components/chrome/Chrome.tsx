"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Moon, Sun } from "@phosphor-icons/react";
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

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-bars flex h-[var(--bar)] items-stretch border-b border-rule bg-paper/90 backdrop-blur-md">
        <Link href="/" className="flex items-center px-4 text-[0.95rem] font-semibold tracking-[-0.01em] [font-stretch:106%] md:px-6" aria-label="Sumanth Manjunath, home">
          Sumanth Manjunath
        </Link>
        <div className="hidden min-w-0 flex-1 items-stretch border-l border-rule md:flex" aria-hidden>
          <span className="mono flex w-40 items-center border-r border-rule px-3 text-mute"><span className="truncate">{name}</span></span>
          <span className="flex items-center px-3 text-sm italic text-faint [font-stretch:80%]">fx</span>
          <span className="relative flex min-w-0 flex-1 items-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={fx} className="mono truncate text-ink"
                initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                {fx}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
        <div className="ml-auto flex items-stretch">
          <button type="button" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="grid w-11 place-items-center border-l border-rule text-mute transition-colors hover:bg-band hover:text-ink">
            {theme === "dark" ? <Sun size={17} weight="bold" /> : <Moon size={17} weight="bold" />}
          </button>
          <a href={meta.resume} target="_blank" rel="noreferrer"
            className="hidden items-center border-l border-rule px-4 text-sm font-medium text-mute transition-colors hover:bg-band hover:text-ink sm:flex">
            Résumé
          </a>
          <a href={"mailto:" + meta.email}
            className="flex items-center bg-accent px-4 text-sm font-semibold text-onaccent transition-colors hover:bg-ink hover:text-paper md:px-5">
            Email me
          </a>
        </div>
      </header>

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
