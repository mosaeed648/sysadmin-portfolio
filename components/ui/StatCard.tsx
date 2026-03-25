type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-lg border border-[#b5d4f4] bg-[var(--primary-light)] px-6 py-5">
      <p className="font-display text-3xl font-bold text-[var(--text-heading)]">{value}</p>
      <p className="mt-1 text-sm text-[var(--text-muted)]">{label}</p>
    </div>
  );
}
