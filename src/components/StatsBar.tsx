import { STATS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function StatsBar() {
  return (
    <section
      id="sec-stats"
      className="grid grid-cols-1 gap-5 pt-[72px] sm:grid-cols-2 sm:pt-[88px] lg:grid-cols-4"
    >
      {STATS.map((stat, i) => (
        <Reveal key={stat.value} delay={i * 90}>
          <div className="flex flex-col gap-2.5 rounded-xl border border-os-border bg-os-panel px-6 py-7 transition-all duration-[250ms] hover:-translate-y-1 hover:border-os-accent">
            <div className="font-mono text-[32px] font-bold text-os-accent sm:text-[38px]">
              {stat.value}
            </div>
            <div className="text-[13px] leading-[1.5] text-os-muted">
              {stat.label}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
