"use client";

import { useEffect, useRef } from "react";
import { hexToGlow, ACCENT } from "@/lib/utils";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct =
        (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 || 0;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed left-0 top-0 z-[200] h-0.5 w-0 bg-os-accent"
      style={{ boxShadow: `0 0 10px ${hexToGlow(ACCENT)}` }}
      aria-hidden
    />
  );
}
