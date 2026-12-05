import type { Metadata } from "next";
import Image from "next/image";

import { aboutSections } from "@/components/public/about/about-data";
import { AboutImageCard } from "@/components/public/about/about-image-card";
import { AboutPageFrame } from "@/components/public/about/about-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "About Us | Adarsh School",
  description: "Learn about Adarsh School and explore its overview, mission, governance, facilities and faculty.",
};

export default function AboutPage() {
  return (
    <AboutPageFrame
      currentPage="About Us"
      title="A place to learn, grow and belong."
      description="Welcome to Adarsh School. School history, educational approach and community information will be added using verified, school-approved details."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <div className="grid items-center gap-7 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-9 lg:p-10">
              <p className="text-sm font-semibold tracking-[0.14em] text-accent-foreground uppercase">Our school</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                An introduction to Adarsh School
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                This introduction is a placeholder for the school’s approved story and educational philosophy. It will be updated when verified information is provided.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Explore the sections below for information about the school, its governance, facilities and faculty. All names and descriptions currently shown are placeholders.
              </p>
            </div>
            <figure className="group relative min-h-72 overflow-hidden rounded-2xl bg-muted shadow-md sm:min-h-96">
              <Image
                src="/images/adarsh-campus-placeholder.webp"
                alt="Illustrative placeholder photograph of a leafy campus and students"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                Illustrative campus image · Not an official school photograph
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="Explore Adarsh School"
            title="Learn more about the school"
            description="Choose a section to read more. Official school statements, names, dates and details will be added after confirmation."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {aboutSections.map((section) => (
              <AboutImageCard
                key={section.href}
                image={section.image}
                imageAlt={section.imageAlt}
                title={section.title}
                description={section.description}
                href={section.href}
              />
            ))}
          </div>
        </Container>
      </Section>
    </AboutPageFrame>
  );
}
