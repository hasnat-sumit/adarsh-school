import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const sectionSpacing = {
  default: "py-section",
  compact: "py-section-compact",
  none: "",
} as const;

type SectionProps = ComponentProps<"section"> & {
  spacing?: keyof typeof sectionSpacing;
};

function Section({
  className,
  spacing = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(sectionSpacing[spacing], className)}
      {...props}
    />
  );
}

export { Section };
export type { SectionProps };
