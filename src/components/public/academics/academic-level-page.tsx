import Image from "next/image";

import { AcademicInfoCard } from "@/components/public/academics/academic-info-card";
import { AcademicsPageFrame } from "@/components/public/academics/academics-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

type AcademicLevelPageProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  classRange: string;
  availability: string;
  pageLabel: string;
};

function AcademicLevelPage({
  title,
  description,
  image,
  imageAlt,
  classRange,
  availability,
  pageLabel,
}: AcademicLevelPageProps) {
  return (
    <AcademicsPageFrame currentPage={pageLabel} title={title} description={description}>
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <figure className="group relative min-h-72 overflow-hidden rounded-2xl bg-muted shadow-md sm:min-h-[26rem]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                Illustrative placeholder image
              </figcaption>
            </figure>
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold tracking-[0.12em] text-accent-foreground uppercase">Class range</p>
              <p className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{classRange}</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{availability}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Detailed information about the section, curriculum and student support will be added after school confirmation.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="compact" className="w-full bg-muted">
        <Container width="wide">
          <SectionHeading
            eyebrow="Section information"
            title="Details to be confirmed"
            description="These topics organize the information families can expect to find here. Official details are pending confirmation."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-10">
            <AcademicInfoCard
              title="Programme overview"
              description="An approved overview of this section’s learning programme will be added here."
              note="Placeholder content"
            />
            <AcademicInfoCard
              title="Curriculum and learning"
              description="Subjects, syllabus and learning information will be added from school-approved materials."
              note="Details pending"
            />
            <AcademicInfoCard
              title="Progression information"
              description="Progression and transition details will be published after they are confirmed by the school."
              note="Details pending"
            />
          </div>
        </Container>
      </Section>
    </AcademicsPageFrame>
  );
}

export { AcademicLevelPage };
