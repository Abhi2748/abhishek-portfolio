"use client";

import { useEffect, useState } from "react";

export function TopBar() {
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-[150] flex h-[46px] items-center justify-between border-b border-os-border bg-[rgba(10,12,16,0.78)] px-[clamp(14px,3vw,24px)] backdrop-blur-[12px]">
      <span className="font-mono text-xs font-bold text-os-accent">
        ABHISHEK.OS
      </span>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-2 font-mono text-[11px] text-os-dim sm:text-xs">
          <span className="inline-block h-[7px] w-[7px] animate-pulse-dot rounded-full bg-os-accent" />
          open_to_work
        </span>
        <span className="hidden font-mono text-xs text-os-dim sm:inline">
          {clock}
        </span>
      </div>
    </header>
  );
}
