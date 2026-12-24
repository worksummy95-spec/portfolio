"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import Reveal from "@/components/ui/Reveal";
import Rise from "@/components/ui/Rise";
import { meta } from "@/lib/content";

export default function Contact() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(meta.email); setCopied("done"); }
    catch { setCopied("failed"); }
    window.setTimeout(() => setCopied("idle"), 2400);
  };

  /* The address swells under the cursor, letter by letter. */
  const mail = useRef<HTMLAnchorElement>(null);
  const swell = (clientX: number | null) => {
    mail.current?.querySelectorAll<HTMLElement>("span").forEach((el) => {
      const r = el.getBoundingClientRect();
      const t = clientX === null ? 0 : Math.max(0, 1 - Math.abs(clientX - (r.left + r.width / 2)) / 190);
      el.style.fontStretch = `${88 + 37 * t}%`;
      el.style.fontWeight = String(Math.round(520 + 300 * t));
    });
  };

  return (
    <footer id="contact" tabIndex={-1} className="mx-auto max-w-wrap px-4 pt-24 outline-none md:px-6 md:pt-36">
      <Reveal>
        <Rise text="Have a problem nobody has structured yet?" className="display max-w-[18ch] text-[clamp(2.3rem,6.4vw,5.6rem)]" />
        <p className="prose-measure mt-6 text-lg text-mute md:text-xl">
          I am open to brand marketing and corporate communications roles, and to the occasional project. The full walkthrough of any case, with the working files, is available in an interview.
        </p>
      </Reveal>

      <Reveal className="mt-12 border-y-2 border-ink md:mt-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 md:py-10">
          <a ref={mail} href={"mailto:" + meta.email} aria-label={"Email " + meta.email}
            onPointerMove={(e) => e.pointerType === "mouse" && swell(e.clientX)} onPointerLeave={() => swell(null)}
            className="display break-all text-[clamp(1.5rem,5.4vw,5rem)] text-accent">
            {meta.email.split("").map((ch, i) => (
              <span key={i} aria-hidden className="transition-[font-stretch,font-weight] duration-300 ease-out [font-stretch:88%] [font-weight:520]">{ch}</span>
            ))}
          </a>
          <button type="button" onClick={copy} className="btn shrink-0" aria-live="polite">
            {copied === "done" ? <Check size={16} weight="bold" aria-hidden /> : <Copy size={16} weight="bold" aria-hidden />}
            {copied === "done" ? "Copied" : copied === "failed" ? "Copy failed, select it instead" : "Copy address"}
          </button>
        </div>
      </Reveal>

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8 text-[0.95rem]">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          <li><a href={meta.linkedin} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">LinkedIn <ArrowUpRight size={14} weight="bold" aria-hidden /></a></li>
          <li><a href={meta.resume} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5">Résumé (PDF) <ArrowUpRight size={14} weight="bold" aria-hidden /></a></li>
        </ul>
        <p className="text-mute">{meta.name}, {meta.location}. © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
