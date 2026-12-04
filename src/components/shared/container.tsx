import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const containerWidths = {
  content: "max-w-content",
  wide: "max-w-wide",
  narrow: "max-w-narrow",
} as const;

type ContainerProps = ComponentProps<"div"> & {
  width?: keyof typeof containerWidths;
};

function Container({
  className,
  width = "content",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-gutter",
        containerWidths[width],
        className,
      )}
      {...props}
    />
  );
}

export { Container };
export type { ContainerProps };
