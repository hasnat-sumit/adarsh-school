import type { Metadata } from "next";
import Image from "next/image";
import { BookOpenCheck, Landmark, Sprout } from "lucide-react";

import { AboutInfoCard } from "@/components/public/about/about-info-card";
import { AboutPageFrame } from "@/components/public/about/about-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "School Overview | Adarsh School",
  description: "An introduction to Adarsh School, with school-specific details marked for confirmation.",
};

export default function SchoolOverviewPage() {
  return (
    <AboutPageFrame
      currentPage="School Overview"
      title="School Overview"
      description="An introduction to Adarsh School. The school’s history and official educational approach will be added after verification."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <SectionHeading
                eyebrow="Introduction"
                title="Welcome to Adarsh School"
                description="This school introduction is placeholder copy. Approved information about the school and its community will be added when available."
              />
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Adarsh School’s educational philosophy and learning approach should be described here by the school. No official history, programmes or outcomes are stated on this page until verified information is provided.
              </p>
            </div>
            <figure className="group relative min-h-72 overflow-hidden rounded-2xl bg-muted shadow-md sm:min-h-96">
              <Image
                src="/images/classroom-placeholder.webp"
                alt="Illustrative placeholder photograph of classroom learning"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                Illustrative classroom image
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="About the school"
            title="A school story shaped by its community"
            description="These overview topics are presented as placeholders until the school confirms its own information."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            <AboutInfoCard
              icon={BookOpenCheck}
              eyebrow="Educational philosophy"
              title="Learning approach"
              description="The school’s educational philosophy, teaching approach and learning priorities will be described here after approval."
            />
            <AboutInfoCard
              icon={Sprout}
              eyebrow="School environment"
              title="Learning community"
              description="A verified description of the school environment and student experience is awaiting confirmation."
            />
            <AboutInfoCard
              icon={Landmark}
              eyebrow="School history"
              title="Our history"
              description="School founding date, milestones and history are placeholders and will be added from an approved source."
            />
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
