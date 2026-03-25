import { SkillBadge } from "@/components/ui/SkillBadge";
import { cn } from "@/lib/utils";

type TimelineEntryProps = {
  date: string;
  role: string;
  company: string;
  bullets: string[];
  tags: string[];
  type: "work" | "education";
};

export function TimelineEntry({ date, role, company, bullets, tags, type }: TimelineEntryProps) {
  return (
    <div className="relative pl-8">
      <span
        className={cn(
          "absolute left-0 top-2 h-3 w-3 rounded-full",
          type === "work" ? "bg-[var(--primary)]" : "bg-[var(--teal)]"
        )}
      />
      <p className="font-mono text-xs text-[var(--text-muted)]">{date}</p>
      <article className="mt-2 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-6 py-6">
        <h3 className="text-base font-semibold text-[var(--text-heading)]">{role}</h3>
        <p className="mt-1 text-sm italic text-[var(--text-muted)]">{company}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--text-dark)]">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <SkillBadge key={tag} label={tag} variant="primary" />
          ))}
        </div>
      </article>
    </div>
  );
}
