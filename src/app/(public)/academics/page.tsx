import type { Metadata } from "next";

import { academicPages } from "@/components/public/academics/academics-data";
import { AcademicsPageFrame } from "@/components/public/academics/academics-page-frame";
import { ImageContentCard } from "@/components/public/home/image-content-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Academics | Adarsh School",
  description: "Explore the academic sections, curriculum and school schedule at Adarsh School.",
};

export default function AcademicsPage() {
  return (
    <AcademicsPageFrame
      currentPage="Academics"
      title="Learning at Adarsh School"
      description="Explore the academic sections and learning information. School-specific curriculum, calendar and schedule details will be added after confirmation."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="Academic pathways"
            title="Explore Academics"
            description="Find information about the school’s learning sections, curriculum and academic year."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {academicPages.map((page) => (
              <ImageContentCard
                key={page.href}
                image={page.image}
                imageAlt={page.imageAlt}
                eyebrow={page.eyebrow}
                title={page.title}
                description={page.description}
                href={page.href}
                actionLabel="Explore page"
              />
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-accent/70 bg-accent/40 px-5 py-4 text-sm leading-relaxed text-accent-foreground">
            Primary: Classes 1–5. Secondary: Classes 6–10, with the current launch supporting Classes 1–8. Classes 9–10 are included for future expansion.
          </p>
        </Container>
      </Section>
    </AcademicsPageFrame>
  );
}
