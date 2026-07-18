"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PIPE_NODES, PROJECTS, type Project } from "@/lib/data";
import { ACCENT, hexToGlow } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

function GlowCard({ children }: { children: ReactNode }) {
  const cardRef = useRef<HTMLElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const layer = layerRef.current;
    if (!card || !layer) return;

    const glow = hexToGlow(ACCENT, 0.07);

    const onMove = (ev: MouseEvent) => {
      const r = card.getBoundingClientRect();
      layer.style.background = `radial-gradient(480px circle at ${ev.clientX - r.left}px ${ev.clientY - r.top}px, ${glow}, transparent 70%)`;
      layer.style.opacity = "1";
    };
    const onLeave = () => {
      layer.style.opacity = "0";
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <article
      ref={cardRef}
      data-glow="1"
      className="relative flex flex-col gap-7 overflow-hidden rounded-[14px] border border-os-border bg-[rgba(16,19,26,0.72)] p-[clamp(24px,4vw,44px)] backdrop-blur-[10px] transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-os-borderHover"
    >
      <div
        ref={layerRef}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        aria-hidden
      />
      {children}
    </article>
  );
}

function PipelineViz() {
  const [activePipe, setActivePipe] = useState(-1);

  useEffect(() => {
    let pi = 0;
    const id = setInterval(() => {
      setActivePipe(pi % 6 < 4 ? pi % 6 : -1);
      pi++;
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex flex-col gap-[18px] rounded-[10px] border border-os-border bg-[rgba(10,12,16,0.85)] px-5 py-7 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="font-mono text-[11px] tracking-[0.12em] text-os-dim">
          CHAT PIPELINE — 4-NODE LANGGRAPH
        </div>
        <div className="shrink-0 font-mono text-[11px] text-os-accent">
          ● live
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="rounded-md border border-dashed border-os-borderHover px-3.5 py-2.5 font-mono text-xs text-os-muted">
          user input
        </div>
        <span className="font-mono text-os-faint">→</span>
        {PIPE_NODES.map((name, i) => {
          const active = activePipe === i;
          return (
            <div key={name} className="flex items-center gap-2 sm:gap-3">
              <div
                className="rounded-md px-3.5 py-2.5 font-mono text-xs transition-all duration-[400ms]"
                style={{
                  border: `1px solid ${active ? ACCENT : "#2a3140"}`,
                  color: active ? "#e8eaee" : "#8a93a3",
                  background: active ? hexToGlow(ACCENT, 0.1) : "transparent",
                  boxShadow: active
                    ? `0 0 18px ${hexToGlow(ACCENT, 0.35)}`
                    : "none",
                }}
              >
                {name}
              </div>
              <span className="font-mono text-os-faint">→</span>
            </div>
          );
        })}
        <div className="rounded-md border border-dashed border-os-borderHover px-3.5 py-2.5 font-mono text-xs text-os-muted">
          reply &lt;1.5s
        </div>
      </div>
      <div className="flex flex-wrap gap-5">
        <div className="font-mono text-[11px] text-os-dim">
          ↑ pgvector semantic memory
        </div>
        <div className="font-mono text-[11px] text-os-dim">
          ↑ Redis semantic cache
        </div>
        <div className="font-mono text-[11px] text-os-dim">
          ↑ asyncio.gather × 7 parallel tasks
        </div>
      </div>
    </div>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Reveal delay={index * 90}>
      <GlowCard>
        <div className="relative flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h3 className="m-0 font-mono text-xl font-semibold sm:text-2xl">
              {project.title}
            </h3>
            {project.role && (
              <div className="text-[13px] text-os-dim">{project.role}</div>
            )}
          </div>
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] text-os-accent no-underline hover:underline"
          >
            {project.link.label}
          </a>
        </div>

        <div className="relative grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-7">
          {(
            [
              ["PROBLEM", project.problem],
              ["APPROACH", project.approach],
              ["RESULT", project.result],
            ] as const
          ).map(([label, text]) => (
            <div key={label} className="flex flex-col gap-2">
              <div className="font-mono text-xs tracking-[0.1em] text-os-dim">
                {label}
              </div>
              <p className="m-0 text-sm leading-[1.65] text-[#b6bdc9] text-pretty">
                {text}
              </p>
            </div>
          ))}
        </div>

        {project.pipeline && <PipelineViz />}
      </GlowCard>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="sec-projects"
      className="flex flex-col gap-10 pt-[150px]"
    >
      <Reveal>
        <ScrambleText
          as="h2"
          text="FEATURED_PROJECTS"
          className="m-0 font-mono text-[15px] font-medium tracking-[0.12em] text-os-muted"
        />
      </Reveal>
      {PROJECTS.map((project, i) => (
        <ProjectCard key={project.title} project={project} index={i + 1} />
      ))}
    </section>
  );
}
