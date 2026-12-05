import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { galleryItems } from "@/components/public/home/homepage-data";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

function PhotoGallerySection() {
  return (
    <Section id="gallery" spacing="compact" className="w-full bg-background">
      <Container width="wide">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="A glimpse of school life"
            title="Photo Gallery"
            description="These illustrative images are placeholders and should be replaced with approved Adarsh School photographs."
          />
          <Link
            href="/gallery"
            className="mb-1 inline-flex w-fit shrink-0 items-center gap-2 font-semibold text-primary outline-none hover:text-primary/75 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
          >
            View full gallery
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {galleryItems.map((item) => (
            <figure
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  style={{ objectPosition: item.objectPosition ?? "center" }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-black/55 px-3 py-1 text-[0.68rem] font-medium text-white backdrop-blur-sm">
                  Illustrative
                </span>
              </div>
              <figcaption className="px-4 py-3 text-sm font-medium text-foreground sm:px-5 sm:py-4">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export { PhotoGallerySection };
