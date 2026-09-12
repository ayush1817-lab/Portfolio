import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title?: ReactNode;
  aside?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  aside,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        {title && (
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
            {title}
          </h2>
        )}
      </div>
      {aside && <div className="text-sm text-ink-secondary">{aside}</div>}
    </div>
  );
}
