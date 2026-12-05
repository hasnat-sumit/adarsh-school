import type { Metadata } from "next";

import { governanceMembers } from "@/components/public/about/about-data";
import { AboutPageFrame } from "@/components/public/about/about-page-frame";
import { ProfileCard } from "@/components/public/about/profile-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Board of Governance | Adarsh School",
  description: "Placeholder profiles for the Adarsh School Board of Governance.",
};

export default function GovernancePage() {
  return (
    <AboutPageFrame
      currentPage="Board of Governance"
      title="Board of Governance"
      description="Governance member names, designations, portraits and biographies shown here are placeholders. Official details will be published after confirmation."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="Leadership"
            title="Governance profiles"
            description="These profile cards show the planned layout. They do not identify current or former Adarsh School representatives."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {governanceMembers.map((member) => (
              <ProfileCard
                key={member.id}
                name={member.name}
                designation={member.designation}
                department={member.department}
                biography={member.biography}
                portraitLabel="Illustrative portrait placeholder"
              />
            ))}
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
