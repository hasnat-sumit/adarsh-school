import type { Metadata } from "next";

import { studentLifePages } from "@/components/public/student-life/student-life-data";
import { StudentLifePageFrame } from "@/components/public/student-life/student-life-page-frame";
import { ImageContentCard } from "@/components/public/home/image-content-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Student Life | Adarsh School",
  description: "Explore student activities, Hifz-ul-Quran, school events and the photo gallery.",
};

export default function StudentLifePage() {
  return (
    <StudentLifePageFrame
      currentPage="Student Life"
      title="Student Life at Adarsh School"
      description="Explore activity topics, programme information, school events and illustrative photographs. Details about current school offerings are placeholders until confirmed."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="Beyond the classroom"
            title="Explore Student Life"
            description="Find the topics and information areas the school plans to share with students and families."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {studentLifePages.map((page) => (
              <ImageContentCard
                key={page.href}
                image={page.image}
                imageAlt={page.imageAlt}
                eyebrow={page.eyebrow}
                title={page.title}
                description={page.description}
                href={page.href}
                actionLabel="Explore section"
              />
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-accent/70 bg-accent/40 px-5 py-4 text-sm leading-relaxed text-accent-foreground">
            Activity and programme availability, schedules, event dates and school-specific details remain unconfirmed placeholders.
          </p>
        </Container>
      </Section>
    </StudentLifePageFrame>
  );
}
