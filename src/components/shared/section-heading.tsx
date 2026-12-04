import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  level?: 1 | 2 | 3;
  align?: "left" | "center";
  className?: string;
};

function SectionHeading({
  title,
  description,
  eyebrow,
  level = 2,
  align = "left",
  className,
}: SectionHeadingProps) {
  const Heading = `h${level}` as ElementType;
  const isCentered = align === "center";

  return (
    <header
      className={cn(
        "flex max-w-3xl flex-col gap-3",
        isCentered && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-[0.14em] text-accent-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="font-heading text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </Heading>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export { SectionHeading };
export type { SectionHeadingProps };
