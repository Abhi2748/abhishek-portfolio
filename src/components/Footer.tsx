"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { LINKS } from "@/lib/data";
import { ACCENT } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

type TermLine = { text: string; color: string };

export function Footer() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [termLines, setTermLines] = useState<TermLine[]>([
    {
      text: "Welcome to ABHISHEK.OS. This terminal is real — type `help`.",
      color: "#58606f",
    },
  ]);

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    const cmd = e.currentTarget.value.trim().toLowerCase();
    e.currentTarget.value = "";
    if (!cmd) return;

    const out: TermLine[] = [{ text: `➜ ~ ${cmd}`, color: "#e8eaee" }];
    const add = (text: string, color = "#8a93a3") => out.push({ text, color });

    if (cmd.startsWith("warp")) {
      const map: Record<string, string> = {
        home: "sec-hero",
        impact: "sec-stats",
        work: "sec-projects",
        log: "sec-exp",
        shell: "sec-contact",
      };
      const arg = cmd.split(/\s+/)[1];
      if (map[arg]) {
        add(`warping to sector ${arg}…`, ACCENT);
        const el = document.getElementById(map[arg]);
        if (el) {
          window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - 60,
            behavior: "smooth",
          });
        }
      } else {
        add("usage: warp home|impact|work|log|shell", "#58606f");
      }
      setTermLines((prev) => [...prev, ...out].slice(-40));
      return;
    }

    switch (cmd) {
      case "help":
        add("available commands:", "#58606f");
        add("  whoami      — who is this guy");
        add("  projects    — featured work + links");
        add("  skills      — the stack");
        add("  contact     — get in touch");
        add("  warp <sec>  — fly to a sector (home|impact|work|log|shell)");
        add("  clear       — clean the screen");
        break;
      case "whoami":
        add("Abhishek Reddy Gorla — AI/ML Engineer", ACCENT);
        add("Agentic systems & RAG. Holly Springs, NC.");
        add("M.S. Data Science, CU Boulder.");
        break;
      case "projects":
        add(
          "[1] AlterEGO — 14-agent mobile AI app → get-alter-ego.com",
          ACCENT
        );
        add(
          "[2] JSON-to-SQL Generator — 97.0% accuracy → llm-sql-generator.vercel.app",
          ACCENT
        );
        add(
          "[3] ClaimDesk — 74%→95% RAG retrieval → claimdesk-sage.vercel.app",
          ACCENT
        );
        break;
      case "skills":
        add("claude platform ██████████ enterprise · code · design · mcp");
        add("llm & genai     ██████████ langgraph · rag · evals · routing");
        add("engineering     █████████░ python · fastapi · rn · docker · aws");
        break;
      case "contact":
        add(`email    → ${LINKS.email}`, ACCENT);
        add("github   → github.com/Abhi2748");
        add("linkedin → linkedin.com/in/abhishek-reddy-1872b3220");
        break;
      case "clear":
        setTermLines([]);
        return;
      case "sudo":
      case "sudo hire":
        add("permission granted. inbox is open →", ACCENT);
        add(LINKS.email);
        break;
      default:
        add(`command not found: ${cmd}. try \`help\``, "#c96a6a");
    }

    setTermLines((prev) => [...prev, ...out].slice(-40));
  };

  return (
    <footer
      id="sec-contact"
      className="relative mt-[170px] flex flex-col gap-7 border-t border-os-border pb-[130px] pt-[72px]"
    >
      <Reveal>
        <ScrambleText
          as="h2"
          text="CONTACT_SHELL"
          className="m-0 font-mono text-[15px] font-medium tracking-[0.12em] text-os-muted"
        />
      </Reveal>

      <Reveal delay={90}>
        <div
          onClick={() => inputRef.current?.focus()}
          className="relative cursor-text overflow-hidden rounded-xl border border-os-border bg-[rgba(13,15,20,0.85)] backdrop-blur-[10px]"
          style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}
        >
          <div className="flex items-center gap-2 border-b border-os-border bg-[rgba(16,19,26,0.9)] px-4 py-3">
            <span className="h-[11px] w-[11px] rounded-full bg-os-borderHover" />
            <span className="h-[11px] w-[11px] rounded-full bg-os-borderHover" />
            <span className="h-[11px] w-[11px] rounded-full bg-os-accent" />
            <span className="ml-2 font-mono text-xs text-os-dim">
              abhishek@portfolio — zsh · type `help`
            </span>
          </div>
          <div className="flex min-h-[220px] flex-col px-5 py-5 font-mono text-[13px] leading-[1.9] sm:text-[13.5px] sm:px-5 sm:pb-6">
            {termLines.map((tl, i) => (
              <div
                key={`${i}-${tl.text.slice(0, 12)}`}
                className="whitespace-pre-wrap"
                style={{ color: tl.color }}
              >
                {tl.text}
              </div>
            ))}
            <div className="flex items-center gap-2">
              <span className="text-os-accent">➜</span>
              <span className="text-os-dim">~</span>
              <input
                ref={inputRef}
                onKeyDown={handleKey}
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command input"
                className="flex-1 border-none bg-transparent font-mono text-[13px] text-os-text sm:text-[13.5px]"
                style={{ caretColor: ACCENT }}
              />
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={180}>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <a
            href={`mailto:${LINKS.email}`}
            className="font-mono text-[15px] text-os-accent no-underline hover:underline"
          >
            {LINKS.email} ↗
          </a>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] text-os-muted no-underline hover:text-os-accent"
            >
              GitHub ↗
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] text-os-muted no-underline hover:text-os-accent"
            >
              LinkedIn ↗
            </a>
            <span className="font-mono text-[13px] text-os-faint">
              © 2026 ABHISHEK.OS
            </span>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
