import type { LucideIcon } from "lucide-react";

type AboutInfoCardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  eyebrow?: string;
};

function AboutInfoCard({ title, description, icon: Icon, eyebrow }: AboutInfoCardProps) {
  return (
    <article className="h-full rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-7">
      {Icon && (
        <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      )}
      {eyebrow && (
        <p className={`${Icon ? "mt-5" : ""} text-xs font-semibold tracking-[0.12em] text-accent-foreground uppercase`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`${Icon || eyebrow ? "mt-2" : ""} font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl`}>
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>
    </article>
  );
}

export { AboutInfoCard };
