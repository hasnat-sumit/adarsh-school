import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

function AdmissionsCtaSection() {
  return (
    <Section
      id="admissions"
      spacing="compact"
      className="w-full bg-primary text-primary-foreground"
    >
      <Container width="wide">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-primary-foreground/[0.06] px-6 py-9 shadow-lg sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -top-14 -right-6 size-52 rounded-full border border-white/10" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.14em] text-primary-foreground/75 uppercase">
              Admissions
            </p>
            <h2 className="mt-3 font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Take the next step with Adarsh School.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
              Explore the admission information and online application pathway.
              Detailed requirements and application services will be added when
              confirmed.
            </p>
          </div>
          <div className="relative mt-7 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <Button
              size="lg"
              render={<Link href="/admissions/process" />}
              className="h-12 bg-white px-6 text-primary hover:bg-white/90"
            >
              Explore admissions
              <ArrowRight aria-hidden="true" className="ml-1 size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/admissions/apply" />}
              className="h-12 border-primary-foreground/60 bg-transparent px-6 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
            >
              Apply online
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export { AdmissionsCtaSection };
