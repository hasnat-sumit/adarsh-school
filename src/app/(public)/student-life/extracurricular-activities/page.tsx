import type { Metadata } from "next";
import { Blocks, BookOpen, Crown, Grid3X3, MessageCircle } from "lucide-react";

import { activityTopics } from "@/components/public/student-life/student-life-data";
import { StudentLifeInfoCard } from "@/components/public/student-life/student-life-info-card";
import { StudentLifePageFrame } from "@/components/public/student-life/student-life-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Extracurricular Activities | Adarsh School",
  description: "Placeholder information about extracurricular activity topics at Adarsh School.",
};

const activityIcons = [Crown, Blocks, Grid3X3, MessageCircle, BookOpen] as const;

export default function ExtracurricularActivitiesPage() {
  return (
    <StudentLifePageFrame
      currentPage="Activities & Clubs"
      title="Extracurricular Activities"
      description="Chess, Rubik's Cube, Sudoku, Debating Club and English Club are included as requested activity topics. Their availability and organization at Adarsh School have not been confirmed."
    >
      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="Activities and clubs"
            title="Explore activity topics"
            description="The cards below provide a place for future school-approved details. They do not confirm that a club or activity currently operates at the school."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {activityTopics.map((activity, index) => (
              <StudentLifeInfoCard
                key={activity.title}
                icon={activityIcons[index]}
                title={activity.title}
                description={activity.description}
                note="Availability to be confirmed"
              />
            ))}
          </div>
        </Container>
      </Section>
    </StudentLifePageFrame>
  );
}
