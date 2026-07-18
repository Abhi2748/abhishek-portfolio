"use client";

import { NAV_SECTIONS } from "@/lib/data";
import { scrollToSection, useActiveSection } from "@/hooks/useActiveSection";
import { ACCENT, hexToGlow } from "@/lib/utils";

export function DockNav() {
  const active = useActiveSection();

  return (
    <nav
      className="fixed bottom-3.5 left-1/2 z-[160] flex -translate-x-1/2 gap-0.5 rounded-full border border-os-border bg-[rgba(13,15,20,0.82)] p-[5px] backdrop-blur-[14px]"
      style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.55)" }}
      aria-label="Section navigation"
    >
      {NAV_SECTIONS.map((nav) => {
        const isActive = active === nav.id;
        return (
          <a
            key={nav.id}
            href={`#${nav.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(nav.id);
            }}
            className="flex items-center rounded-full px-3 py-2.5 font-mono text-[11px] tracking-[0.05em] no-underline transition-colors duration-[250ms] hover:text-os-text sm:px-3.5 sm:py-3"
            style={{
              color: isActive ? ACCENT : "#58606f",
              background: isActive ? hexToGlow(ACCENT, 0.12) : "transparent",
            }}
          >
            {nav.label}
          </a>
        );
      })}
    </nav>
  );
}
