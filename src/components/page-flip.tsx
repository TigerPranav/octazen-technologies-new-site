"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

function paintSheets() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const height = window.innerHeight || 1;
  const start = height * 0.86;
  const end = height * 0.36;

  document.querySelectorAll<HTMLElement>(".sheet-turn").forEach((sheet) => {
    if (reduce) {
      sheet.style.setProperty("--turn", "0");
      return;
    }

    const seam = sheet.getBoundingClientRect().bottom;
    let progress = (start - seam) / (start - end);
    progress = Math.min(1, Math.max(0, progress));
    progress = progress * progress * (3 - 2 * progress);
    sheet.style.setProperty("--turn", progress.toFixed(3));
  });
}

export default function PageFlip() {
  useLenis(() => paintSheets());

  useEffect(() => {
    paintSheets();
    window.addEventListener("scroll", paintSheets, { passive: true });
    window.addEventListener("resize", paintSheets);
    return () => {
      window.removeEventListener("scroll", paintSheets);
      window.removeEventListener("resize", paintSheets);
    };
  }, []);

  return null;
}
