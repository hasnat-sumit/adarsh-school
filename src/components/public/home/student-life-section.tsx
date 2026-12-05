import { studentLifeItems } from "@/components/public/home/homepage-data";
import { ImageContentCard } from "@/components/public/home/image-content-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

function StudentLifeSection() {
  return (
    <Section id="student-life" spacing="compact" className="w-full bg-card">
      <Container width="wide">
        <SectionHeading
          eyebrow="Beyond the classroom"
          title="Student Life"
          description="Programme summaries and event details will be added using school-approved information."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {studentLifeItems.map((item) => (
            <ImageContentCard
              key={item.number}
              image={item.image}
              imageAlt={item.imageAlt}
              title={item.title}
              description={item.description}
              href={item.href}
              actionLabel="Explore more"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export { StudentLifeSection };
