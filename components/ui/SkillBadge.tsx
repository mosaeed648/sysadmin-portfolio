import { cn } from "@/lib/utils";

type SkillBadgeProps = {
  label: string;
  variant?: "primary" | "teal" | "neutral";
};

export function SkillBadge({ label, variant = "primary" }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-lg border px-4 py-2 text-center text-[13px] font-medium",
        variant === "primary" && "border-[#b5d4f4] bg-[var(--color-surface)] text-[var(--primary)]",
        variant === "teal" && "border-[var(--primary)]/40 bg-[var(--primary-light)]/40 text-[var(--primary)]",
        variant === "neutral" && "border-[var(--color-border-soft)] bg-[var(--bg-warm)] text-[var(--text-muted)]"
      )}
    >
      {label}
    </span>
  );
}
