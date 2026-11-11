"use client";
import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

/* The theme lives on <html data-theme>; an inline script in the layout sets it before paint. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) || "light");
  }, []);
  const toggle = useCallback(() => {
    const next: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setTheme(next);
  }, []);
  return { theme, toggle };
}
