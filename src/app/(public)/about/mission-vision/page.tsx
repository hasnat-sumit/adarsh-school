import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

import { AboutInfoCard } from "@/components/public/about/about-info-card";
import { AboutPageFrame } from "@/components/public/about/about-page-frame";
import { educationalValues } from "@/components/public/about/about-data";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Mission & Vision | Adarsh School",
  description: "Placeholder mission, vision and educational values for Adarsh School.",
};

const valueIcons = [Compass, Sparkles, HeartHandshake, ShieldCheck] as const;

export default function MissionVisionPage() {
  return (
    <AboutPageFrame
      currentPage="Mission & Vision"
      title="Mission & Vision"
      description="The school’s official mission and vision statements are not yet available. This page keeps them clearly marked as placeholders until approved wording is provided."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-7">
            <AboutInfoCard
              icon={Compass}
              eyebrow="Placeholder statement"
              title="Our Mission"
              description="The official mission statement will be added here after it is confirmed and approved by the school."
            />
            <AboutInfoCard
              icon={Eye}
              eyebrow="Placeholder statement"
              title="Our Vision"
              description="The official vision statement will be added here after it is confirmed and approved by the school."
            />
          </div>
        </Container>
      </Section>

      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="Educational values"
            title="Principles to be confirmed"
            description="The following themes are placeholders for school-approved educational values, not official statements."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {educationalValues.map((value, index) => (
              <AboutInfoCard
                key={value.title}
                icon={valueIcons[index]}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
