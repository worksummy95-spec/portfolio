"use client";
import { useEffect } from "react";
import Lenis from "lenis";

/* Lenis smooth scroll on a plain rAF loop, plus in-page anchor handling. Off for reduced motion. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced ? null : new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    let id = 0;
    if (lenis) {
      const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    }
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", url.hash);
      if (lenis) lenis.scrollTo(el, { offset: -56 });
      else el.scrollIntoView();
      el.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(id); lenis?.destroy(); document.removeEventListener("click", onClick); };
  }, []);
  return <>{children}</>;
}
