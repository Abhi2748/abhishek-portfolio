import { CustomCursor } from "@/components/CustomCursor";
import { DockNav } from "@/components/DockNav";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectCard";
import { Scene3D } from "@/components/Scene3D";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { StatsBar } from "@/components/StatsBar";
import { Ticker } from "@/components/Ticker";
import { TopBar } from "@/components/TopBar";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden text-os-text">
      <Scene3D />
      <CustomCursor />
      <ScrollProgress />
      <TopBar />
      <DockNav />

      <div className="relative z-[2] pt-[46px]">
        <Hero />
        <Ticker />

        <div className="mx-auto max-w-content px-[clamp(18px,4vw,40px)]">
          <StatsBar />
          <ProjectsSection />
          <ExperienceTimeline />
          <Skills />
          <Footer />
        </div>
      </div>
    </div>
  );
}
