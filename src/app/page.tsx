import type { Metadata } from "next";

import { HeroSection } from "@/components/public/home/hero-section";
import { WelcomeSection } from "@/components/public/home/welcome-section";
import { AcademicSections } from "@/components/public/home/academic-sections";
import { WhyChooseSection } from "@/components/public/home/why-choose-section";
import { GovernanceSection } from "@/components/public/home/governance-section";
import { StudentLifeSection } from "@/components/public/home/student-life-section";
import { NewsAchievementsSection } from "@/components/public/home/news-achievements-section";
import { AdmissionsCtaSection } from "@/components/public/home/admissions-cta-section";
import { PhotoGallerySection } from "@/components/public/home/photo-gallery-section";
import { SiteFooter } from "@/components/public/home/site-footer";

export const metadata: Metadata = {
  title: "Adarsh School",
  description:
    "Welcome to Adarsh School. School-specific information is being prepared for publication.",
};

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <WelcomeSection />
        <AcademicSections />
        <WhyChooseSection />
        <GovernanceSection />
        <StudentLifeSection />
        <NewsAchievementsSection />
        <AdmissionsCtaSection />
        <PhotoGallerySection />
      </main>
      <SiteFooter />
    </>
  );
}
