import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, CalendarDays, Users } from "lucide-react";

import { StudentLifeInfoCard } from "@/components/public/student-life/student-life-info-card";
import { StudentLifePageFrame } from "@/components/public/student-life/student-life-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Hifz-ul-Quran Programme | Adarsh School",
  description: "Placeholder page for school-approved Hifz-ul-Quran programme information.",
};

export default function HifzUlQuranPage() {
  return (
    <StudentLifePageFrame
      currentPage="Hifz-ul-Quran"
      title="Hifz-ul-Quran Programme"
      description="This dedicated page will present the programme using information approved by Adarsh School. Programme details have not yet been provided."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <div className="grid items-center gap-7 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-9">
              <p className="text-sm font-semibold tracking-[0.14em] text-accent-foreground uppercase">Programme overview</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Information to be confirmed</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The school-approved programme description, eligibility, learning approach and participation guidance will be added here when confirmed.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                No schedule, teaching method or programme outcome is assumed on this page.
              </p>
            </div>
            <figure className="group relative min-h-72 overflow-hidden rounded-2xl bg-muted shadow-md sm:min-h-96">
              <Image
                src="/images/classroom-placeholder.webp"
                alt="Illustrative placeholder classroom photograph, not a photo of the Hifz-ul-Quran programme"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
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
            eyebrow="Programme information"
            title="Details families can expect"
            description="These headings are placeholders for approved information, not claims about the current programme."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-10">
            <StudentLifeInfoCard
              icon={BookOpen}
              title="Programme description"
              description="The official overview and learning details are pending confirmation."
              note="To be confirmed"
            />
            <StudentLifeInfoCard
              icon={Users}
              title="Participation"
              description="Eligibility, enrollment and participation guidance will be published when approved."
              note="To be confirmed"
            />
            <StudentLifeInfoCard
              icon={CalendarDays}
              title="Schedule and contact"
              description="Programme timings and the appropriate contact information have not been provided."
              note="To be confirmed"
            />
          </div>
        </Container>
      </Section>
    </StudentLifePageFrame>
  );
}
