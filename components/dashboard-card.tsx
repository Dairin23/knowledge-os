type DashboardCardProps = {
  label: string;
  value: string;
  detail: string;
  tone: string;
};

export function DashboardCard({ label, value, detail, tone }: DashboardCardProps) {
  return (
    <article className="panel p-6">
      <div className={`mb-6 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink ${tone}`}>
        {label}
      </div>
      <p className="text-4xl font-semibold text-ink">{value}</p>
      <p className="mt-2 text-sm text-ink/65">{detail}</p>
    </article>
  );
}
