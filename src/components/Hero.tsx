"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LINKS, TRACE_LINES } from "@/lib/data";
import { ParticleCanvas } from "./ParticleCanvas";
import { ScrambleText } from "./ScrambleText";
import { ACCENT, hexToGlow } from "@/lib/utils";

type TraceLine = (typeof TRACE_LINES)[number];

export function Hero() {
  const [traceLines, setTraceLines] = useState<TraceLine[]>([]);
  const [traceRunning, setTraceRunning] = useState(true);
  const badgeWrapRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTraceLines([]);
    setTraceRunning(true);
    const timers = TRACE_LINES.map((_, i) =>
      setTimeout(() => {
        setTraceLines(TRACE_LINES.slice(0, i + 1));
        setTraceRunning(i < TRACE_LINES.length - 1);
      }, 500 + i * 650)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!badgeRef.current || !badgeWrapRef.current) return;
      const r = badgeWrapRef.current.getBoundingClientRect();
      if (
        r.width &&
        e.clientX > r.left - 200 &&
        e.clientX < r.right + 200 &&
        e.clientY > r.top - 200 &&
        e.clientY < r.bottom + 200
      ) {
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        badgeRef.current.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg)`;
      } else {
        badgeRef.current.style.transform = "rotateY(0deg) rotateX(0deg)";
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <header
      id="sec-hero"
      className="relative flex min-h-[calc(100vh-46px)] items-center overflow-hidden"
    >
      <ParticleCanvas />

      <div className="relative mx-auto flex w-full max-w-content flex-col items-center justify-between gap-12 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:gap-16 lg:px-10 lg:py-[60px]">
        <div className="flex max-w-[640px] flex-col gap-6">
          <div className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-os-accent sm:text-[13px]">
            <span
              className="inline-block h-2 w-2 rounded-full bg-os-accent"
              style={{ boxShadow: `0 0 12px ${ACCENT}` }}
            />
            <span>AI/ML ENGINEER — AGENTIC SYSTEMS &amp; RAG</span>
          </div>

          <ScrambleText
            as="h1"
            text="Abhishek Reddy Gorla"
            className="m-0 min-h-[2.12em] font-mono text-[clamp(2rem,6vw,4rem)] font-bold leading-[1.06] tracking-[-0.02em]"
          />

          <p className="m-0 text-base leading-[1.65] text-os-muted text-pretty sm:text-lg">
            I build production-grade agentic AI — multi-agent systems, RAG
            pipelines, and the evaluation harnesses that keep them honest.
          </p>

          <div className="min-h-[116px] rounded-[10px] border border-os-border bg-[rgba(10,12,16,0.85)] px-[18px] py-4 font-mono text-[12px] leading-[2] backdrop-blur-sm sm:text-[12.5px]">
            {traceLines.map((line) => (
              <div key={line.t}>
                <span className="text-os-faint">{line.t}</span>{" "}
                <span
                  style={{ color: line.accent ? ACCENT : "#8a93a3" }}
                >
                  {line.tag}
                </span>{" "}
                <span className="text-[#b6bdc9]">{line.text}</span>
              </div>
            ))}
            {traceRunning && (
              <span className="animate-blink text-os-accent">▋</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-os-accent px-5 py-3 font-mono text-[13px] font-semibold text-os-bg no-underline transition-all duration-200 hover:-translate-y-0.5 hover:text-os-bg sm:px-6"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 8px 24px ${hexToGlow(ACCENT)}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              GitHub ↗
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-os-borderHover px-5 py-[11px] font-mono text-[13px] text-os-text no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-os-accent hover:text-os-accent sm:px-6"
            >
              LinkedIn ↗
            </a>
            <span className="font-mono text-[13px] text-os-dim">
              {LINKS.location}
            </span>
          </div>
        </div>

        {/* 3D ID badge */}
        <div
          ref={badgeWrapRef}
          className="shrink-0 [perspective:900px]"
        >
          <div
            ref={badgeRef}
            className="relative flex w-[260px] flex-col gap-3.5 rounded-[20px] border border-os-borderHover bg-os-panel p-[18px] pb-5 transition-transform duration-150 ease-out [transform-style:preserve-3d] sm:w-[300px]"
            style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }}
          >
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-os-dim">
              <span>ID.CARD // 2748</span>
              <span className="text-os-accent">◆ VERIFIED</span>
            </div>
            <div className="relative h-[260px] w-full overflow-hidden rounded-xl border border-os-border sm:h-[300px]">
              <Image
                src="/images/profile.jpg"
                alt="Abhishek Reddy Gorla"
                fill
                priority
                sizes="300px"
                className="object-cover object-[50%_12%]"
              />
            </div>
            <div className="flex flex-col gap-[3px]">
              <div className="font-mono text-[14px] font-semibold sm:text-[15px]">
                GORLA, ABHISHEK REDDY
              </div>
              <div className="font-mono text-[11px] text-os-dim">
                CLEARANCE: PRODUCTION · ROLE: AI/ML ENGINEER
              </div>
            </div>
            <div className="flex gap-1">
              <div className="h-[5px] flex-[3] rounded-[3px] bg-os-accent" />
              <div className="h-[5px] flex-1 rounded-[3px] bg-os-borderHover" />
              <div className="h-[5px] flex-[2] rounded-[3px] bg-os-borderHover" />
              <div className="h-[5px] flex-1 rounded-[3px] bg-os-accent opacity-50" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[26px] left-1/2 hidden -translate-x-1/2 font-mono text-[11px] tracking-[0.2em] text-os-faint lg:block">
        SCROLL ↓
      </div>
    </header>
  );
}
