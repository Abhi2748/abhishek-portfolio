import { EXPERIENCE } from "@/lib/data";
import { ACCENT, hexToGlow } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

export function ExperienceTimeline() {
  return (
    <section
      id="sec-exp"
      className="flex flex-col gap-7 pt-[96px] lg:pt-[120px]"
    >
      <Reveal>
        <ScrambleText
          as="h2"
          text="EXPERIENCE_LOG"
          className="m-0 font-mono text-[15px] font-medium tracking-[0.12em] text-os-muted"
        />
      </Reveal>

      <div className="relative flex flex-col">
        <div className="absolute bottom-6 left-[5px] top-6 hidden w-px bg-os-border md:block" />

        {EXPERIENCE.map((item, i) => (
          <Reveal key={item.date} delay={(i + 1) * 90}>
            <div className="grid grid-cols-1 items-start gap-2 py-5 md:grid-cols-[28px_210px_1fr] md:gap-5 md:py-6">
              <div
                className="mt-[5px] hidden h-[11px] w-[11px] rounded-full md:block"
                style={{
                  background: item.active ? ACCENT : "#2a3140",
                  boxShadow: item.active
                    ? `0 0 14px ${hexToGlow(ACCENT)}`
                    : "none",
                }}
              />
              <div
                className="font-mono text-[13px]"
                style={{ color: item.active ? ACCENT : "#58606f" }}
              >
                {item.date}
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-base font-semibold">{item.title}</div>
                <div className="text-sm leading-[1.6] text-os-muted">
                  {item.description}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="pl-0 text-[13px] text-os-dim md:pl-12">
        M.S. Data Science — University of Colorado Boulder
      </div>
    </section>
  );
}
