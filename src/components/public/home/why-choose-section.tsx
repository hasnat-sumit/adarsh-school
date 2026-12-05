import {
  BookOpenCheck,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { schoolValues } from "@/components/public/home/homepage-data";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

const valueIcons = [BookOpenCheck, Sparkles, HeartHandshake, ShieldCheck] as const;

function WhyChooseSection() {
  return (
    <Section spacing="compact" className="w-full bg-muted">
      <Container width="wide">
        <SectionHeading
          eyebrow="Our approach"
          title="Why Choose Adarsh School?"
          description="The themes below are starting points for school-approved information and examples."
        />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {schoolValues.map((value, index) => {
            const Icon = valueIcons[index];

            return (
              <li
                key={value.number}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md lg:p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-accent-foreground uppercase">
                  {value.number} / Our values
                </p>
                <h3 className="mt-2 font-heading text-xl leading-snug font-semibold tracking-tight text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}

export { WhyChooseSection };
