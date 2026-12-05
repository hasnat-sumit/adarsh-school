import { academicSections } from "@/components/public/home/homepage-data";
import { ImageContentCard } from "@/components/public/home/image-content-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

function AcademicSections() {
  return (
    <Section id="academics" spacing="compact" className="w-full bg-card">
      <Container width="wide">
        <SectionHeading
          eyebrow="Academics"
          title="Academic Sections"
          description="A clear pathway from primary learning through secondary study, with room for future growth."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
          {academicSections.map((section) => (
            <ImageContentCard
              key={section.number}
              image={section.image}
              imageAlt={section.imageAlt}
              eyebrow={`${section.classes} · ${section.status}`}
              title={section.title}
              description={section.description}
              href={section.href}
              actionLabel="Explore section"
            />
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-accent/70 bg-accent/40 px-5 py-4 text-sm leading-relaxed text-accent-foreground">
          Current launch coverage is Classes 1–8. Classes 9–10 are included in
          the structure for future expansion.
        </p>
      </Container>
    </Section>
  );
}

export { AcademicSections };
