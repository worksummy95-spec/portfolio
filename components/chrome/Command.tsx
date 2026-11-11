"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowElbowDownLeft, ArrowRight, ArrowUpRight, Copy, FileText, Moon } from "@phosphor-icons/react";
import { meta, sheets, work } from "@/lib/content";

type Item = { id: string; group: string; label: string; hint: string; keys?: string; run: () => void; Icon: typeof ArrowRight };

/*
 * The formula bar, made real. Type to find a sheet, a case or an action;
 * arrows move the selection, Enter runs it. Opens from the bar, Cmd/Ctrl+K or "/".
 */
export default function Command({ open, onClose, onTheme }: { open: boolean; onClose: () => void; onTheme: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [at, setAt] = useState(0);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash) {
        const a = document.createElement("a");
        a.href = href; a.hidden = true; document.body.appendChild(a); a.click(); a.remove();
      } else router.push(href);
    };
    return [
      ...sheets.map((s) => ({ id: "s-" + s.id, group: "Sheets", label: s.tab, hint: s.fx, run: go("/#" + s.id), Icon: ArrowRight })),
      ...work.map((w) => ({ id: "c-" + w.slug, group: "Cases", label: w.title, hint: `=CASE("${w.n}")`, keys: [w.client, w.desc, w.proof, w.mode].join(" "), run: go("/work/" + w.slug), Icon: ArrowRight })),
      { id: "a-mail", group: "Actions", label: "Copy email address", hint: meta.email, Icon: Copy, run: () => { navigator.clipboard?.writeText(meta.email).catch(() => {}); } },
      { id: "a-cv", group: "Actions", label: "Open résumé (PDF)", hint: "new tab", Icon: FileText, run: () => { window.open(meta.resume, "_blank", "noopener"); } },
      { id: "a-li", group: "Actions", label: "Open LinkedIn", hint: "new tab", Icon: ArrowUpRight, run: () => { window.open(meta.linkedin, "_blank", "noopener"); } },
      { id: "a-theme", group: "Actions", label: "Switch light and dark", hint: "theme", Icon: Moon, run: onTheme },
    ];
  }, [router, onTheme]);

  const shown = useMemo(() => {
    const t = q.replace(/^=/, "").trim().toLowerCase();
    return t ? items.filter((i) => (i.label + " " + i.hint + " " + i.group + " " + (i.keys ?? "")).toLowerCase().includes(t)) : items;
  }, [q, items]);

  useEffect(() => { setAt(0); }, [q]);
  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement;
    setQ(""); setNote("");
    const id = window.setTimeout(() => input.current?.focus(), 30);
    document.documentElement.style.overflow = "hidden";
    return () => { window.clearTimeout(id); document.documentElement.style.overflow = ""; opener.current?.focus?.(); };
  }, [open]);

  const run = (item?: Item) => {
    if (!item) return;
    item.run();
    if (item.id === "a-mail") { setNote("Copied " + meta.email); window.setTimeout(onClose, 900); } else onClose();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setAt((v) => (v + 1) % Math.max(1, shown.length)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAt((v) => (v - 1 + shown.length) % Math.max(1, shown.length)); }
    else if (e.key === "Enter") { e.preventDefault(); run(shown[at]); }
    else if (e.key === "Tab") e.preventDefault();
  };

  let last = "";
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] bg-ink/35 backdrop-blur-[3px]" onMouseDown={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <motion.div role="dialog" aria-modal="true" aria-label="Search the portfolio" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}
            className="relative mx-auto mt-[11vh] flex max-h-[72vh] w-[min(92vw,42rem)] flex-col bg-sheet shadow-[var(--shadow)]"
            initial={{ y: -18, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}>
            <span aria-hidden className="cell-select z-10" />
            <label className="flex h-14 items-center gap-3 border-b border-rule px-4">
              <span className="text-sm italic text-faint [font-stretch:80%]">fx</span>
              <span className="mono text-accent">=</span>
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a sheet, a case or an action"
                aria-label="Search" role="combobox" aria-expanded aria-controls="cmd-list" aria-activedescendant={shown[at]?.id}
                className="h-full min-w-0 flex-1 bg-transparent text-[1.05rem] !outline-none placeholder:text-faint" />
              <span className="kbd">esc</span>
            </label>
            <ul id="cmd-list" role="listbox" data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto p-2">
              {shown.length === 0 && <li className="px-3 py-8 text-center text-mute">Nothing matches. <span className="mono">#N/A</span></li>}
              {shown.map((item, i) => {
                const head = item.group !== last; last = item.group;
                const on = i === at;
                return (
                  <li key={item.id} role="presentation">
                    {head && <p className="colhead px-3 pb-1.5 pt-3">{item.group}</p>}
                    <button id={item.id} role="option" aria-selected={on} type="button" tabIndex={-1} onMouseMove={() => setAt(i)} onClick={() => run(item)}
                      ref={(el) => { if (on) el?.scrollIntoView({ block: "nearest" }); }}
                      className={"relative flex h-11 w-full cursor-pointer items-center gap-3 px-3 text-left transition-colors duration-150 " + (on ? "text-onaccent" : "text-ink")}>
                      {on && <motion.span layoutId="cmd-select" className="absolute inset-0 bg-accent" transition={{ type: "spring", stiffness: 600, damping: 44 }} />}
                      <item.Icon size={16} weight="bold" className="relative shrink-0" aria-hidden />
                      <span className="relative min-w-0 flex-1 truncate font-medium">{item.label}</span>
                      <span className={"mono relative hidden truncate sm:block " + (on ? "opacity-80" : "text-faint")}>{item.hint}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="flex items-center gap-4 border-t border-rule px-4 py-2.5 text-[0.8rem] text-mute" aria-live="polite">
              {note ? <span className="font-semibold text-accent">{note}</span> : (
                <>
                  <span className="flex items-center gap-1.5"><span className="kbd">↑</span><span className="kbd">↓</span> move</span>
                  <span className="flex items-center gap-1.5"><span className="kbd"><ArrowElbowDownLeft size={11} weight="bold" /></span> run</span>
                </>
              )}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
