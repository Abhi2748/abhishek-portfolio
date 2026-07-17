"use client";

import { NAV_SECTIONS } from "@/lib/data";
import { scrollToSection, useActiveSection } from "@/hooks/useActiveSection";
import { ACCENT, hexToGlow } from "@/lib/utils";

export function NavRail() {
  const active = useActiveSection();

  return (
    <>
      {/* Desktop left rail */}
      <nav
        className="fixed bottom-0 left-0 top-[46px] z-[140] hidden w-[76px] flex-col items-center justify-center gap-[26px] border-r border-os-border bg-[rgba(10,12,16,0.6)] backdrop-blur-md md:flex"
        aria-label="Section navigation"
      >
        {NAV_SECTIONS.map((nav) => {
          const isActive = active === nav.id;
          return (
            <a
              key={nav.id}
              href={`#${nav.id}`}
              title={nav.label}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(nav.id);
              }}
              className="flex flex-col items-center gap-[5px] font-mono text-[10px] tracking-[0.08em] no-underline transition-colors duration-[250ms] hover:text-os-accent"
              style={{ color: isActive ? ACCENT : "#3a4252" }}
            >
              <span
                className="h-[9px] w-[9px] rounded-full border transition-all duration-[250ms]"
                style={{
                  borderColor: isActive ? ACCENT : "#2a3140",
                  background: isActive ? ACCENT : "transparent",
                  boxShadow: isActive
                    ? `0 0 10px ${hexToGlow(ACCENT, 0.5)}`
                    : "none",
                }}
              />
              <span>{nav.num}</span>
            </a>
          );
        })}
      </nav>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-[140] flex items-center justify-around border-t border-os-border bg-[rgba(10,12,16,0.92)] px-2 py-2 backdrop-blur-md md:hidden"
        aria-label="Mobile section navigation"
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
              className="flex flex-col items-center gap-1 px-2 py-1 font-mono text-[10px] tracking-[0.08em] no-underline transition-colors"
              style={{ color: isActive ? ACCENT : "#3a4252" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: isActive ? ACCENT : "#2a3140",
                  boxShadow: isActive
                    ? `0 0 8px ${hexToGlow(ACCENT, 0.5)}`
                    : "none",
                }}
              />
              {nav.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
