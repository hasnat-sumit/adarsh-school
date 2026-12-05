import { governanceMembers } from "@/components/public/home/homepage-data";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

function PortraitPlaceholder({ number }: { number: string }) {
  return (
    <div className="relative flex aspect-[4/3] items-end justify-center overflow-hidden bg-gradient-to-br from-secondary via-muted to-accent/70">
      <div className="absolute top-5 left-5 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-[0.65rem] font-semibold tracking-wide text-primary uppercase backdrop-blur-sm">
        Portrait placeholder
      </div>
      <svg
        role="img"
        aria-label={`Illustrative profile portrait placeholder ${number}`}
        viewBox="0 0 240 210"
        className="h-[88%] w-auto text-primary/80"
      >
        <circle cx="120" cy="72" r="40" fill="currentColor" opacity=".25" />
        <path d="M80 72c0-23 17-42 40-42s40 19 40 42c-8-9-19-14-40-14s-32 5-40 14Z" fill="currentColor" opacity=".8" />
        <path d="M43 207c5-53 31-81 77-81s72 28 77 81H43Z" fill="currentColor" opacity=".62" />
        <path d="M103 127 120 153l17-26" fill="none" stroke="var(--card)" strokeWidth="5" opacity=".75" />
      </svg>
    </div>
  );
}

function GovernanceSection() {
  return (
    <Section id="governance" spacing="compact" className="w-full bg-background">
      <Container width="wide">
        <SectionHeading
          eyebrow="Leadership"
          title="Board of Governance"
          description="Member names, roles and portraits are placeholders. They will be replaced with verified, approved information."
        />
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {governanceMembers.map((member) => (
            <li
              key={member.number}
              className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <PortraitPlaceholder number={member.number} />
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-accent-foreground uppercase">
                  Designation to be confirmed
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground">
                  {member.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A short approved biography will be added when governance
                  information is confirmed.
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export { GovernanceSection };
