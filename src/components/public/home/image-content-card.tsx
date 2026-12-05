import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ImageContentCardProps = {
  image: string;
  imageAlt: string;
  eyebrow?: string;
  date?: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
};

function ImageContentCard({
  image,
  imageAlt,
  eyebrow,
  date,
  title,
  description,
  href,
  actionLabel,
}: ImageContentCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-black/50 px-3 py-1 text-[0.68rem] font-medium tracking-wide text-white backdrop-blur-sm">
          Illustrative placeholder
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {(eyebrow || date) && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-wide text-accent-foreground">
            {eyebrow && <span className="uppercase">{eyebrow}</span>}
            {date && <span className="font-normal tracking-normal text-muted-foreground">{date}</span>}
          </div>
        )}
        <h3 className="font-heading text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
        <Link
          href={href}
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary outline-none transition-colors hover:text-primary/75 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
        >
          {actionLabel}
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}

export { ImageContentCard };
