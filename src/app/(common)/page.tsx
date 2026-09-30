import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";

const PartnerLogos = dynamic(() => import("@/components/home/PartnerLogos"));
const CourseDiscovery = dynamic(
  () => import("@/components/home/CourseDiscovery"),
);
const LearningPaths = dynamic(() => import("@/components/home/LearningPaths"));
const GrowthSection = dynamic(() => import("@/components/home/GrowthSection"));
const CreatorCTA = dynamic(() => import("@/components/home/CreatorCta"));
const Testimonials = dynamic(() => import("@/components/home/Testimonials"));

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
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
