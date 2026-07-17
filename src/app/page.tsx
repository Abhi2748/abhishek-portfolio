import { CustomCursor } from "@/components/CustomCursor";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { NavRail } from "@/components/NavRail";
import { ProjectsSection } from "@/components/ProjectCard";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { StatsBar } from "@/components/StatsBar";
import { Ticker } from "@/components/Ticker";
import { TopBar } from "@/components/TopBar";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden text-os-text">
      <CustomCursor />
      <ScrollProgress />
      <TopBar />
      <NavRail />

      <div className="pb-[60px] pt-[46px] md:pb-0 md:pl-[76px]">
        <Hero />
        <Ticker />

        <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-10">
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
