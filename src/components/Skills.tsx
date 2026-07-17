import { SKILL_CLUSTERS } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

export function Skills() {
  return (
    <section
      id="sec-skills"
      className="flex flex-col gap-7 pt-[96px] lg:pt-[120px]"
    >
      <Reveal>
        <ScrambleText
          as="h2"
          text="SKILL_CLUSTERS"
          className="m-0 font-mono text-[15px] font-medium tracking-[0.12em] text-os-muted"
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SKILL_CLUSTERS.map((cluster, i) => (
          <Reveal key={cluster.title} delay={(i + 1) * 90}>
            <div className="flex h-full flex-col gap-4 rounded-xl border border-os-border bg-os-panel p-7 transition-all duration-[250ms] hover:-translate-y-1 hover:border-os-accent">
              <div className="font-mono text-[13px] font-semibold text-os-accent">
                {cluster.title}
              </div>
              <ul className="m-0 flex list-none flex-col gap-[9px] p-0 text-sm leading-[1.5] text-[#b6bdc9]">
                {cluster.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
