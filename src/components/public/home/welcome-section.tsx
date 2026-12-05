import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

function WelcomeSection() {
  return (
    <Section id="welcome" spacing="compact" className="w-full bg-background">
      <Container width="wide">
        <div className="grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-9 lg:p-10">
            <SectionHeading
              eyebrow="About the school"
              title="Learning with purpose. Growing with confidence."
              description="A school’s story is best told in its own words. Verified history, educational approach and community details will be added here."
            />
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Welcome to Adarsh School. This introduction is a placeholder for
              the school’s approved overview and a brief explanation of its
              educational approach.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-primary outline-none hover:text-primary/75 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              Discover the school
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <figure className="group relative min-h-72 overflow-hidden rounded-2xl bg-muted shadow-md sm:min-h-96">
            <Image
              src="/images/classroom-placeholder.webp"
              alt="Illustrative placeholder photograph of a teacher guiding students in a classroom"
              fill
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm sm:text-sm">
              Illustrative classroom photograph
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}

export { WelcomeSection };
