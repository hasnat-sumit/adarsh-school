import type { Metadata } from "next";
import { Clock3 } from "lucide-react";

import { scheduleItems } from "@/components/public/academics/academics-data";
import { AcademicsPageFrame } from "@/components/public/academics/academics-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Daily Schedule | Adarsh School",
  description: "Placeholder daily schedule for Adarsh School.",
};

export default function DailySchedulePage() {
  return (
    <AcademicsPageFrame
      currentPage="Daily Schedule"
      title="Daily Schedule"
      description="The school’s daily timings have not been provided. This page shows the schedule structure with every time clearly marked for confirmation."
    >
      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="A school day"
            title="Daily timetable overview"
            description="The schedule below is an outline only. Confirmed times and details will be added when supplied by the school."
          />
          <ol className="mt-8 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm lg:mt-10">
            {scheduleItems.map((item, index) => (
              <li key={item.title} className="grid gap-3 border-b border-border/70 p-5 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center sm:px-7 sm:py-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">0{index + 1}</span>
                  <h2 className="pt-1.5 font-heading text-lg font-semibold text-foreground sm:text-xl">{item.title}</h2>
                </div>
                <span className="ml-14 inline-flex w-fit items-center gap-2 rounded-full bg-accent/60 px-3 py-1.5 text-xs font-semibold text-accent-foreground sm:ml-0">
                  <Clock3 aria-hidden="true" className="size-3.5" />
                  {item.time}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Daily timings may vary by class or school notice. Confirm the current schedule with Adarsh School.
          </p>
        </Container>
      </Section>
    </AcademicsPageFrame>
  );
}
