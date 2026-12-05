import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { newsItems } from "@/components/public/home/homepage-data";
import { ImageContentCard } from "@/components/public/home/image-content-card";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

function NewsAchievementsSection() {
  return (
    <Section id="news" spacing="compact" className="w-full bg-muted">
      <Container width="wide">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="School updates"
            title="News & Achievements"
            description="Updates, announcements and achievements will be published after their details and dates are confirmed."
          />
          <Link
            href="/news"
            className="mb-1 inline-flex w-fit shrink-0 items-center gap-2 font-semibold text-primary outline-none hover:text-primary/75 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
          >
            View all news
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {newsItems.map((item) => (
            <ImageContentCard
              key={item.category}
              image={item.image}
              imageAlt={item.imageAlt}
              eyebrow={item.category}
              date={item.date}
              title={item.title}
              description={item.summary}
              href="/news"
              actionLabel="Read update"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export { NewsAchievementsSection };
