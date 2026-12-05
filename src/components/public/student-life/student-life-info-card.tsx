import type { LucideIcon } from "lucide-react";

type StudentLifeInfoCardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  note?: string;
};

function StudentLifeInfoCard({
  title,
  description,
  icon: Icon,
  note,
}: StudentLifeInfoCardProps) {
  return (
    <article className="h-full rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-7">
      {Icon && (
        <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      )}
      <h2 className={`${Icon ? "mt-5" : ""} font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl`}>
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
      {note && (
        <p className="mt-5 inline-flex rounded-full bg-accent/60 px-3 py-1.5 text-xs font-semibold text-accent-foreground">
          {note}
        </p>
      )}
    </article>
  );
}

export { StudentLifeInfoCard };
