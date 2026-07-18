import { EXPERIENCE } from "@/lib/data";
import { ACCENT, hexToGlow } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

export function ExperienceTimeline() {
  return (
    <section id="sec-exp" className="flex flex-col gap-7 pt-[150px]">
      <Reveal>
        <ScrambleText
          as="h2"
          text="EXPERIENCE_LOG"
          className="m-0 font-mono text-[15px] font-medium tracking-[0.12em] text-os-muted"
        />
      </Reveal>

      <div className="relative flex flex-col rounded-[14px] border border-os-border bg-[rgba(16,19,26,0.55)] px-[clamp(18px,3vw,32px)] py-3 backdrop-blur-md">
        <div className="absolute bottom-9 top-9 w-px bg-os-border left-[calc(clamp(18px,3vw,32px)+5px)]" />

        {EXPERIENCE.map((item, i) => (
          <Reveal key={item.date} delay={(i + 1) * 90}>
            <div className="grid grid-cols-[26px_1fr] items-start gap-4 py-6">
              <div
                className="mt-[5px] h-[11px] w-[11px] rounded-full"
                style={{
                  background: item.active ? ACCENT : "#2a3140",
                  boxShadow: item.active
                    ? `0 0 14px ${hexToGlow(ACCENT)}`
                    : "none",
                }}
              />
              <div className="flex flex-col gap-[5px]">
                <div
                  className="font-mono text-[12.5px]"
                  style={{ color: item.active ? ACCENT : "#58606f" }}
                >
                  {item.date}
                </div>
                <div className="text-base font-semibold">{item.title}</div>
                <div className="text-sm leading-[1.6] text-os-muted">
                  {item.description}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="pl-2 text-[13px] text-os-dim">
        M.S. Data Science — University of Colorado Boulder
      </div>
    </section>
  );
}
