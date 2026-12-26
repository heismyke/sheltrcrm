// Lightweight SVG charts. No chart library needed for these shapes.

export function BarChart({
  data,
  highlight,
}: {
  data: { label: string; value: number }[];
  highlight?: string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-56 items-end gap-1 sm:gap-3">
      {data.map((d) => {
        const active = d.label === highlight;
        return (
          <div
            key={d.label}
            className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <span className="text-[10px] whitespace-nowrap text-muted opacity-0 sm:text-[11px] transition-opacity group-hover:opacity-100">
              ${d.value}k
            </span>
            <div
              className={
                "w-full rounded-t-lg transition-colors " +
                (active ? "bg-espresso" : "bg-linen group-hover:bg-sand")
              }
              style={{ height: `${(d.value / max) * 80}%` }}
            />
            <span
              className={
                "text-xs " +
                (active ? "font-medium text-espresso" : "text-muted")
              }
            >
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function DonutChart({
  segments,
  centerLabel,
  centerValue,
}: {
  segments: { label: string; value: number; color: string }[];
  centerLabel: string;
  centerValue: string;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const arcs = segments.map((s, i) => {
    const before = segments.slice(0, i).reduce((sum, p) => sum + p.value, 0);
    return {
      ...s,
      length: (s.value / total) * circumference,
      offset: (before / total) * circumference,
    };
  });

  return (
    <div className="relative mx-auto size-44">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        {arcs.map((s) => (
          <circle
            key={s.label}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={s.color}
            strokeWidth="11"
            strokeDasharray={`${Math.max(s.length - 1.5, 0)} ${circumference}`}
            strokeDashoffset={-s.offset}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-3xl text-espresso">{centerValue}</span>
        <span className="text-xs text-muted">{centerLabel}</span>
      </div>
    </div>
  );
}
