import { Hero } from "@/components/home/Hero";
import { UniverseCards } from "@/components/home/UniverseCards";
import { IntroVidance } from "@/components/home/IntroVidance";
import { WhyVidance } from "@/components/home/WhyVidance";
import { Philosophy } from "@/components/home/Philosophy";
import { CoursePreview } from "@/components/home/CoursePreview";
import { Teachers } from "@/components/home/Teachers";
import { Testimonials } from "@/components/home/Testimonials";
import { SchedulePreview } from "@/components/home/SchedulePreview";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroVidance />
      <UniverseCards />
      <WhyVidance />
      <Philosophy />
      <CoursePreview />
      <Teachers />
      <Testimonials />
      <SchedulePreview />
      <CTASection />
    </>
  );
}
