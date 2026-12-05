import type { Metadata } from "next";
import { BookOpen, ClipboardCheck, Library, NotebookTabs } from "lucide-react";

import { academicPages, curriculumTopics } from "@/components/public/academics/academics-data";
import { AcademicInfoCard } from "@/components/public/academics/academic-info-card";
import { AcademicsPageFrame } from "@/components/public/academics/academics-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Curriculum | Adarsh School",
  description: "Placeholder curriculum information for Adarsh School.",
};

const topicIcons = [BookOpen, NotebookTabs, ClipboardCheck, Library] as const;

export default function CurriculumPage() {
  return (
    <AcademicsPageFrame
      currentPage="Curriculum"
      title="Curriculum"
      description="The curriculum and subject information on this page is intentionally left as placeholder content until approved school details are available."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="Learning framework"
            title="Curriculum information"
            description="Use this section to find the school-approved syllabus, subject information and curriculum guidance."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {curriculumTopics.map((topic, index) => (
              <AcademicInfoCard
                key={topic.title}
                icon={topicIcons[index]}
                title={topic.title}
                description={topic.description}
                note="Information pending"
              />
            ))}
          </div>
        </Container>
      </Section>
      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="Learning stages"
            title="Curriculum by section"
            description="The current launch supports Classes 1-8. Classes 9-10 are shown as future expansion. Approved curriculum details are pending."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10">
            {academicPages.slice(0, 2).map((stage) => (
              <article key={stage.href} className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold tracking-wide text-accent-foreground">{stage.eyebrow}</p>
                <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{stage.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">Approved syllabus and curriculum information will be added here.</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </AcademicsPageFrame>
  );
}
