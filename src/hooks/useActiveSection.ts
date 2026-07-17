"use client";

import { useEffect, useState } from "react";
import { NAV_SECTIONS } from "@/lib/data";

export function useActiveSection() {
  const [active, setActive] = useState<string>("sec-hero");

  useEffect(() => {
    const onScroll = () => {
      let current = "sec-hero";
      NAV_SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) {
          current = id;
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return active;
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 60,
      behavior: "smooth",
    });
  }
}
