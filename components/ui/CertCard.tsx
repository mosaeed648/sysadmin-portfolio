import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type CertCardProps = {
  title: string;
  subtitle: string;
  status: "completed" | "in-progress";
};

export function CertCard({ title, subtitle, status }: CertCardProps) {
  const completed = status === "completed";

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--color-border-soft)]",
        "bg-[var(--color-surface)] px-6 py-5 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(12,68,124,0.16)]"
      )}
    >
      <div className="pointer-events-none absolute top-0 right-0 h-20 w-20 rounded-full bg-[var(--primary)]/10 blur-2xl" />

      <div className="mb-4 flex items-center justify-between gap-3">
        <div
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg border",
            completed
              ? "border-[var(--primary)]/40 bg-[var(--primary-light)]/35"
              : "border-[var(--color-border-soft)] bg-[var(--color-surface-muted)]"
          )}
        >
          <span className={cn("h-2.5 w-2.5 rounded-full", completed ? "bg-[var(--primary)]" : "bg-[var(--text-muted)]")} />
        </div>
        <Badge
          className={cn(
            "border-none px-2.5 py-1 text-[11px] tracking-wide uppercase",
            completed
              ? "bg-[var(--primary)]/15 text-[var(--primary)]"
              : "bg-[var(--color-surface-muted)] text-[var(--text-muted)]"
          )}
        >
          {completed ? "Completed" : "In Progress"}
        </Badge>
      </div>

      <h3 className="relative z-10 text-base leading-snug font-semibold text-[var(--text-heading)]">{title}</h3>
      <p className="relative z-10 mt-2 text-sm text-[var(--text-muted)]">{subtitle}</p>
    </article>
  );
}
