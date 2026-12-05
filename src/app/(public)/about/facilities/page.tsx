import type { Metadata } from "next";

import { AboutImageCard } from "@/components/public/about/about-image-card";
import { AboutPageFrame } from "@/components/public/about/about-page-frame";
import { facilities } from "@/components/public/about/about-data";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Our Facilities | Adarsh School",
  description: "Illustrative facility images and placeholder descriptions for Adarsh School.",
};

export default function FacilitiesPage() {
  return (
    <AboutPageFrame
      currentPage="Our Facilities"
      title="Our Facilities"
      description="Facility information is being prepared. Images on this page are local illustrative placeholders and do not confirm that a facility is available at Adarsh School."
    >
      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="School environment"
            title="Facilities information"
            description="The school will confirm facility names, availability and descriptions before publication."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {facilities.map((facility) => (
              <AboutImageCard
                key={facility.title}
                image={facility.image}
                imageAlt={facility.imageAlt}
                title={facility.title}
                description={facility.description}
              />
            ))}
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
