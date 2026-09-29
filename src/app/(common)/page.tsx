import CourseDiscovery from "@/components/home/CourseDiscovery";
import CreatorCTA from "@/components/home/CreatorCta";
import GrowthSection from "@/components/home/GrowthSection";
import { Hero } from "@/components/home/Hero";
import LearningPaths from "@/components/home/LearningPaths";
import PartnerLogos from "@/components/home/PartnerLogos";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0033e6]">
      {/* grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[95px_95px]"
      />
      <Hero />
      <PartnerLogos />
      <CourseDiscovery />
      <LearningPaths />
      <GrowthSection />
      <CreatorCTA />
      <Testimonials />
    </main>
  );
}
