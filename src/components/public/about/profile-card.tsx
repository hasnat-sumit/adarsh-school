import Image from "next/image";

type ProfileCardProps = {
  name: string;
  designation: string;
  department: string;
  biography: string;
  image?: string;
  imageAlt?: string;
  portraitLabel: string;
};

function ProfileCard({
  name,
  designation,
  department,
  biography,
  image,
  imageAlt,
  portraitLabel,
}: ProfileCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-secondary via-muted to-accent/70">
        {image ? (
          <Image
            src={image}
            alt={imageAlt ?? portraitLabel}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover object-[center_40%]"
          />
        ) : (
          <svg
            role="img"
            aria-label={portraitLabel}
            viewBox="0 0 240 210"
            className="absolute inset-x-0 bottom-0 mx-auto h-[88%] w-auto text-primary/80"
          >
            <circle cx="120" cy="72" r="40" fill="currentColor" opacity=".25" />
            <path d="M80 72c0-23 17-42 40-42s40 19 40 42c-8-9-19-14-40-14s-32 5-40 14Z" fill="currentColor" opacity=".8" />
            <path d="M43 207c5-53 31-81 77-81s72 28 77 81H43Z" fill="currentColor" opacity=".62" />
          </svg>
        )}
        <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-black/55 px-3 py-1 text-[0.68rem] font-medium text-white backdrop-blur-sm">
          {portraitLabel}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.12em] text-accent-foreground uppercase">
          {designation}
        </p>
        <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {name}
        </h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground">{department}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{biography}</p>
      </div>
    </article>
  );
}

export { ProfileCard };
