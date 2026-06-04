import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import ProjectsPreview from "@/components/sections/ProjectsPreview";
import CTABand from "@/components/sections/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ProjectsPreview />
      <CTABand />
    </>
  );
}
