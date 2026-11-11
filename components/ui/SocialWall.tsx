"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, Stack, X } from "@phosphor-icons/react";
import type { SocialPost } from "@/lib/content";

/* Plays while on screen, pauses when it leaves. Never autoplays under reduced motion. */
function AutoVideo({ src, poster, className = "", controls = false }: { src: string; poster: string; className?: string; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || controls || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [controls]);
  return <video ref={ref} src={src} className={className} poster={poster} muted={!controls} loop playsInline controls={controls} autoPlay={controls} preload={controls ? "auto" : "none"} />;
}

function Card({ post, i, onOpen }: { post: SocialPost; i: number; onOpen: () => void }) {
  const [slide, setSlide] = useState(0);
  const timer = useRef<number>(0);
  const start = () => {
    if (post.kind !== "carousel" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setInterval(() => setSlide((s) => (s + 1) % post.slides.length), 1000);
  };
  const stop = () => { window.clearInterval(timer.current); setSlide(0); };
  useEffect(() => () => window.clearInterval(timer.current), []);

  return (
    <motion.figure className="mb-5 break-inside-avoid"
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}>
      <button type="button" onClick={onOpen} onMouseEnter={start} onMouseLeave={stop}
        aria-label={"Open: " + post.caption + (post.desc ? ". " + post.desc : "")}
        className="group relative block w-full cursor-pointer overflow-hidden border border-rule bg-band" style={{ aspectRatio: post.ratio }}>
        {post.kind === "video" ? (
          <AutoVideo src={post.src} poster={post.poster} className="h-full w-full object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.kind === "carousel" ? post.slides[slide] : post.src} alt="" loading="lazy" decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
        )}
      </button>
      <figcaption className="mt-2.5">
        <span className="flex items-center gap-2 text-[0.98rem] font-semibold leading-snug">
          {post.kind === "video" && <Play size={13} weight="fill" className="shrink-0 text-accent" aria-label="Video" />}
          {post.kind === "carousel" && <Stack size={15} weight="bold" className="shrink-0 text-accent" aria-label={`Carousel, ${post.slides.length} slides`} />}
          {post.caption}
        </span>
        {post.desc && <span className="mt-1 block text-sm leading-snug text-mute">{post.desc}</span>}
      </figcaption>
    </motion.figure>
  );
}

function Lightbox({ post, onClose }: { post: SocialPost; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(typeof document !== "undefined" ? (document.activeElement as HTMLElement) : null);
  const slides = post.kind === "carousel" ? post.slides : null;
  const go = useCallback((d: number) => { if (slides) setIdx((v) => (v + d + slides.length) % slides.length); }, [slides]);
  const still = post.kind === "carousel" ? post.slides[idx] : post.kind === "static" ? post.src : "";

  useEffect(() => {
    const opener = openerRef.current;
    closeRef.current?.focus();
    return () => { opener?.focus(); };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [go, onClose]);

  const arrow = "absolute top-1/2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center border-[1.5px] border-ink bg-paper transition-colors hover:bg-ink hover:text-paper";
  return (
    <motion.div className="fixed inset-0 z-overlay flex flex-col bg-paper/95 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label={post.caption}>
      <div className="flex h-[var(--bar)] items-stretch justify-between border-b border-rule" onClick={(e) => e.stopPropagation()}>
        <span className="flex min-w-0 items-center gap-3 px-4 text-sm md:px-6">
          <span className="truncate font-semibold">{post.caption}</span>
          <span className="mono hidden text-faint sm:inline">{post.handle}</span>
          {slides && <span className="mono num text-faint">{idx + 1}/{slides.length}</span>}
        </span>
        <button ref={closeRef} onClick={onClose} className="flex shrink-0 cursor-pointer items-center gap-2 bg-ink px-4 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-onaccent">
          Close <X size={16} weight="bold" aria-hidden />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 md:p-10">
        <div onClick={(e) => e.stopPropagation()} className="flex max-h-full">
          {post.kind === "video" ? (
            <AutoVideo src={post.src} poster={post.poster} controls className="max-h-[calc(100dvh-8rem)] w-auto border border-rule" />
          ) : (
            <AnimatePresence mode="wait">
              <motion.img key={still} src={still} alt={post.caption}
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                className="max-h-[calc(100dvh-8rem)] w-auto border border-rule object-contain shadow-[var(--shadow)]" />
            </AnimatePresence>
          )}
        </div>
        {slides && (
          <>
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous slide" className={arrow + " left-3 md:left-6"}><ArrowLeft size={18} weight="bold" /></button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next slide" className={arrow + " right-3 md:right-6"}><ArrowRight size={18} weight="bold" /></button>
          </>
        )}
      </div>
    </motion.div>
  );
}

export default function SocialWall({ posts, title }: { posts: SocialPost[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      {title && <p className="mb-6 text-sm text-mute">{title.split(" · ")[0]}, from {title.split(" · ").slice(1).join(" and ")}</p>}
      <div className="columns-2 gap-5 md:columns-3">
        {posts.map((p, i) => <Card key={i} post={p} i={i} onOpen={() => setOpen(i)} />)}
      </div>
      <AnimatePresence>
        {open !== null && <Lightbox post={posts[open]} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  );
}
