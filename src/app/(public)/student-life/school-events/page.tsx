import type { Metadata } from "next";
import Image from "next/image";

import { eventTopics } from "@/components/public/student-life/student-life-data";
import { StudentLifePageFrame } from "@/components/public/student-life/student-life-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "School Events | Adarsh School",
  description: "Placeholder school event announcements, calendar and highlights for Adarsh School.",
};

export default function SchoolEventsPage() {
  return (
    <StudentLifePageFrame
      currentPage="School Events"
      title="School Events"
      description="School event dates and details will be published when confirmed. Images on this page are illustrative placeholders, not official Adarsh School event photographs."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="Events and highlights"
            title="School events information"
            description="Announcements, dates and approved photographs will be added after they are supplied by the school."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
            {eventTopics.map((event) => (
              <article key={event.title} className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-black/55 px-3 py-1 text-[0.68rem] font-medium text-white backdrop-blur-sm">Illustrative placeholder</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-wide text-accent-foreground">
                    <span className="uppercase">{event.category}</span>
                    <span className="font-normal tracking-normal text-muted-foreground">{event.date}</span>
                  </div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{event.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{event.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-accent/70 bg-accent/40 px-5 py-4 text-sm leading-relaxed text-accent-foreground">
            Dates and event details shown here are placeholders. Please follow confirmed school notices for current information.
          </p>
        </Container>
      </Section>
    </StudentLifePageFrame>
  );
}
