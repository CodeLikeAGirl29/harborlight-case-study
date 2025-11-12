"use client";

type Stat = { label: string; before: number; after: number };
const W = 420,
  H = 140,
  PAD = 24,
  BAR = 16,
  GAP = 18;

export default function StatsChart({ data }: { data: Stat[] }) {
  const max = Math.max(...data.flatMap((d) => [d.before, d.after]));
  const scale = (v: number) => (v / max) * (W - PAD * 2);

  return (
    <svg
      width={W}
      height={H + data.length * (BAR + GAP)}
      role="img"
      aria-label="Before and After Stats"
    >
      <defs>
        <linearGradient id="after" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      {data.map((d, i) => {
        const y = PAD + i * (BAR + GAP);
        return (
          <g key={d.label} transform={`translate(${PAD}, ${y})`}>
            {/* before */}
            <rect width={scale(d.before)} height={BAR} rx="8" fill="#cbd5e1" />
            {/* after */}
            <rect
              y={BAR + 6}
              width={scale(d.after)}
              height={BAR}
              rx="8"
              fill="url(#after)"
            />
            <text x="0" y={-6} fontSize="12" fill="#334155">
              {d.label}
            </text>
            <text
              x={scale(d.before) + 8}
              y={BAR - 4}
              fontSize="11"
              fill="#475569"
            >
              {d.before}
            </text>
            <text
              x={scale(d.after) + 8}
              y={BAR + 6 + BAR - 4}
              fontSize="11"
              fill="#047857"
            >
              {d.after}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
