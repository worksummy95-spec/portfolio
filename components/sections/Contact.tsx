"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import Reveal from "@/components/ui/Reveal";
import { meta } from "@/lib/content";

export default function Contact() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(meta.email); setCopied("done"); }
    catch { setCopied("failed"); }
    window.setTimeout(() => setCopied("idle"), 2400);
  };

  return (
    <footer id="contact" tabIndex={-1} className="mx-auto max-w-wrap px-4 pt-24 outline-none md:px-6 md:pt-36">
      <Reveal>
        <h2 className="display max-w-[18ch] text-[clamp(2.1rem,5.2vw,4.4rem)]">Have a problem nobody has structured yet?</h2>
        <p className="prose-measure mt-6 text-lg text-mute md:text-xl">
          I am open to digital strategy and transformation roles, and to the occasional project. The full walkthrough of any case, with the working files, is available in an interview.
        </p>
      </Reveal>

      <Reveal className="mt-12 border-y-2 border-ink md:mt-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 md:py-10">
          <a href={"mailto:" + meta.email}
            className="display break-all text-[clamp(1.5rem,5.6vw,5rem)] text-accent transition-[font-stretch,color] duration-700 ease-out [font-stretch:100%] hover:text-ink hover:[font-stretch:118%]">
            {meta.email}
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
