"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowsOutSimple, X } from "@phosphor-icons/react";
import type { Img } from "@/lib/content";

/* An image that opens in a lightbox. Focus moves in on open and back out on close. */
export default function Shot({ img, className = "", priority = false, sizes = "(max-width:768px) 100vw, 60vw" }:
  { img: Img; className?: string; priority?: boolean; sizes?: string }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; trigger?.focus(); };
  }, [open]);

  return (
    <>
      <figure className={className}>
        <motion.button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-label={"View larger: " + img.alt}
          className="group relative block w-full cursor-zoom-in overflow-hidden border border-rule bg-band"
          style={{ aspectRatio: img.ratio || "16/10" }}
          initial={{ clipPath: "inset(0 0 100% 0)" }} whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-6% 0px" }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <Image src={img.src} alt={img.alt} fill priority={priority} sizes={sizes}
            className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.035]" />
          <span aria-hidden className="absolute right-0 top-0 grid h-9 w-9 translate-x-full place-items-center bg-accent text-onaccent transition-transform duration-500 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0">
            <ArrowsOutSimple size={16} weight="bold" />
          </span>
        </motion.button>
        {img.cap && <figcaption className="mt-2.5 text-sm text-mute">{img.cap.replace(" / ", ": ")}</figcaption>}
      </figure>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-overlay flex flex-col bg-paper/95 backdrop-blur-md" onClick={() => setOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            role="dialog" aria-modal="true" aria-label={img.alt}>
            <div className="flex h-[var(--bar)] items-stretch justify-between border-b border-rule" onClick={(e) => e.stopPropagation()}>
              <span className="flex min-w-0 items-center px-4 text-sm font-medium md:px-6"><span className="truncate">{img.cap?.replace(" / ", ": ") || img.alt}</span></span>
              <button ref={closeRef} onClick={() => setOpen(false)} className="flex shrink-0 cursor-pointer items-center gap-2 bg-ink px-4 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-onaccent">
                Close <X size={16} weight="bold" aria-hidden />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center p-4 md:p-10">
              <motion.div className="flex max-h-full" onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="max-h-[calc(100dvh-8rem)] w-auto border border-rule object-contain shadow-[var(--shadow)]" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
