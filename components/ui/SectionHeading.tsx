import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  heading: string;
  centered?: boolean;
  headingClassName?: string;
};

export function SectionHeading({
  eyebrow,
  heading,
  centered = false,
  headingClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center")}>
      <p className="mb-3 text-xs tracking-[0.15em] text-[var(--teal)] uppercase">{eyebrow}</p>
      <h2
        className={cn(
          "font-display text-4xl leading-tight font-bold text-[var(--text-heading)] md:text-5xl",
          headingClassName
        )}
      >
        {heading}
      </h2>
    </div>
  );
}
