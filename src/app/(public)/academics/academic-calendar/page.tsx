import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";

import { calendarItems } from "@/components/public/academics/academics-data";
import { AcademicsPageFrame } from "@/components/public/academics/academics-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Academic Calendar | Adarsh School",
  description: "Placeholder academic calendar for Adarsh School.",
};

export default function AcademicCalendarPage() {
  return (
    <AcademicsPageFrame
      currentPage="Academic Calendar"
      title="Academic Calendar"
      description="The academic calendar will be published after the school confirms its dates. No term, holiday or examination dates are assumed here."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="School year"
            title="Key dates and periods"
            description="Calendar items are listed as placeholders. Please refer to school-approved notices for confirmed dates."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10">
            {calendarItems.map((item) => (
              <article key={item.title} className="flex min-h-40 items-start gap-5 rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <CalendarDays aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{item.title}</h2>
                  <p className="mt-3 rounded-full bg-accent/60 px-3 py-1.5 text-xs font-semibold text-accent-foreground">{item.date}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-7 rounded-xl border border-accent/70 bg-accent/40 px-5 py-4 text-sm leading-relaxed text-accent-foreground">
            Calendar dates are placeholders and should be confirmed with the school before making plans.
          </div>
        </Container>
      </Section>
    </AcademicsPageFrame>
  );
}
