"use client";
import { useEffect, useState } from "react";

/* True once the opening sequence has cleared (or was skipped), so sections can start their own entrances. */
export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "done" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(true); return; }
    const finish = () => setDone(true);
    window.addEventListener("intro-done", finish);
    const fallback = window.setTimeout(finish, 3200);
    return () => { window.removeEventListener("intro-done", finish); window.clearTimeout(fallback); };
  }, []);
  return done;
}

/* Pinned, scroll-driven layouts only run on wide, tall-enough screens with motion allowed. */
export function usePinned(minHeight = 700) {
  const [pin, setPin] = useState(false);
  useEffect(() => {
    const size = window.matchMedia(`(min-width: 1024px) and (min-height: ${minHeight}px)`);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPin(size.matches && !motion.matches);
    update();
    size.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => { size.removeEventListener("change", update); motion.removeEventListener("change", update); };
  }, [minHeight]);
  return pin;
}
