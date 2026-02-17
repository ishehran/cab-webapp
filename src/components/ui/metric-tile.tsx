interface MetricTileProps {
  label: string;
  value: string;
  helper: string;
}

export function MetricTile({ label, value, helper }: MetricTileProps) {
  return (
    <article className="subtle-card rounded-lg p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm text-brand-success">{helper}</p>
    </article>
  );
}

