"use client";
import { useEffect, useRef } from "react";

/*
 * The sheet behind the hero. A faint grid, and the cells under the cursor fill
 * with ink and fade, like a selection being dragged across. A click sends a ring outward. Pointer devices only.
 */
export default function CellField({ size = 64 }: { size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cells = new Map<string, number>();
    const waiting = new Map<string, number>();
    let raf = 0, w = 0, h = 0, last = "";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(" ").join(",");

    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const draw = () => {
      raf = 0;
      const ink = css("--ink"), accent = css("--accent");
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = `rgba(${ink},0.055)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = size; x < w; x += size) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
      for (let y = size; y < h; y += size) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
      ctx.stroke();
      cells.forEach((life, key) => {
        const [cx, cy] = key.split(":").map(Number);
        ctx.fillStyle = `rgba(${accent},${life * 0.16})`;
        ctx.fillRect(cx * size + 1, cy * size + 1, size - 1, size - 1);
        if (key === last) {
          ctx.strokeStyle = `rgba(${accent},${Math.min(1, life * 1.4)})`;
          ctx.lineWidth = 2;
          ctx.strokeRect(cx * size + 1, cy * size + 1, size - 1, size - 1);
        }
        const next = life - 0.022;
        if (next <= 0) cells.delete(key); else cells.set(key, next);
      });
      waiting.forEach((wait, key) => {
        if (wait <= 0) { waiting.delete(key); cells.set(key, 1); } else waiting.set(key, wait - 1);
      });
      if (cells.size || waiting.size) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > w || y > h) return;
      last = `${Math.floor(x / size)}:${Math.floor(y / size)}`;
      cells.set(last, 1);
      if (!raf) raf = requestAnimationFrame(draw);
    };

    /* A click sends a ring of cells outward from where it landed. */
    const press = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > w || y > h) return;
      const cx = Math.floor(x / size), cy = Math.floor(y / size);
      for (let dx = -9; dx <= 9; dx++) for (let dy = -9; dy <= 9; dy++) {
        const d = Math.hypot(dx, dy);
        if (d <= 9 && Math.abs(d - Math.round(d)) < 0.5) waiting.set(`${cx + dx}:${cy + dy}`, Math.round(d * 3));
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(draw); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    return () => { ro.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", press); cancelAnimationFrame(raf); };
  }, [size]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
