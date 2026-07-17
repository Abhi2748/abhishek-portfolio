"use client";

import { useEffect, useRef } from "react";

type ScrambleTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "span";
};

export function ScrambleText({
  text,
  className = "",
  as: Tag = "span",
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const scramble = () => {
      if (done.current) return;
      done.current = true;
      const chars = "█▓▒░<>/{}[]#$%&*+=~";
      let frame = 0;
      const total = 26;
      const timer = setInterval(() => {
        frame++;
        const settled = Math.floor((text.length * frame) / total);
        let out = text.slice(0, settled);
        for (let i = settled; i < text.length; i++) {
          out += text[i] === " " ? " " : chars[Math.floor(Math.random() * chars.length)];
        }
        el.textContent = out;
        if (frame >= total) {
          el.textContent = text;
          clearInterval(timer);
        }
      }, 34);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            scramble();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  return (
    <Tag ref={ref as never} className={className}>
      {text}
    </Tag>
  );
}
