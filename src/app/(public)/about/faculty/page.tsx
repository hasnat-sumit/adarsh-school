import type { Metadata } from "next";

import { facultyMembers } from "@/components/public/about/about-data";
import { AboutPageFrame } from "@/components/public/about/about-page-frame";
import { ProfileCard } from "@/components/public/about/profile-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Teachers & Faculty | Adarsh School",
  description: "Placeholder teacher directory for Adarsh School.",
};

export default function FacultyPage() {
  return (
    <AboutPageFrame
      currentPage="Teachers & Faculty"
      title="Teachers & Faculty"
      description="This directory uses placeholder identities and illustrative images. No real staff names, roles, subjects or biographies are shown."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="Our educators"
            title="Meet the faculty"
            description="Approved staff profiles will be added when the school confirms names, photographs, designations and departments."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {facultyMembers.map((member) => (
              <ProfileCard
                key={member.id}
                name={member.name}
                designation={member.designation}
                department={member.department}
                biography={member.biography}
                image={member.image}
                imageAlt={member.imageAlt}
                portraitLabel="Illustrative placeholder, not a staff portrait"
              />
            ))}
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
