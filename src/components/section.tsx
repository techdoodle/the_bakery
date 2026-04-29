import type { ComponentProps } from "react";

type Props = ComponentProps<"section">;

export function Section({ className, ...props }: Props) {
  return (
    <section
      className={[
        "mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
        className
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

