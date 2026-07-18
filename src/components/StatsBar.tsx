import { STATS } from "@/lib/data";
import { Reveal } from "./Reveal";

export function StatsBar() {
  return (
    <section
      id="sec-stats"
      className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5 pt-[100px]"
    >
      {STATS.map((stat, i) => (
        <Reveal key={stat.value} delay={i * 90}>
          <div className="flex h-full flex-col gap-2.5 rounded-xl border border-os-border bg-[rgba(16,19,26,0.72)] px-6 py-7 backdrop-blur-[10px] transition-all duration-[250ms] hover:-translate-y-1 hover:border-os-accent">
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
