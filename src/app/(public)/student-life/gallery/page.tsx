import type { Metadata } from "next";
import Image from "next/image";

import { studentGalleryItems } from "@/components/public/student-life/student-life-data";
import { StudentLifePageFrame } from "@/components/public/student-life/student-life-page-frame";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Student Life Gallery | Adarsh School",
  description: "Illustrative placeholder image gallery for Adarsh School student life.",
};

export default function StudentLifeGalleryPage() {
  return (
    <StudentLifePageFrame
      currentPage="Gallery"
      title="Student Life Gallery"
      description="This gallery uses existing local illustrative placeholders. Approved Adarsh School photographs will replace them when available."
    >
      <Section spacing="compact" className="w-full bg-background">
        <Container width="wide">
          <SectionHeading
            eyebrow="A glimpse of school life"
            title="Illustrative photo gallery"
            description="All images below are placeholders and should not be understood as official photographs of Adarsh School."
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {studentGalleryItems.map((item) => (
              <figure key={item.id} className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    style={{ objectPosition: item.objectPosition }}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-black/55 px-3 py-1 text-[0.68rem] font-medium text-white backdrop-blur-sm">Illustrative</span>
                </div>
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground sm:px-5 sm:py-4">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>
    </StudentLifePageFrame>
  );
}
