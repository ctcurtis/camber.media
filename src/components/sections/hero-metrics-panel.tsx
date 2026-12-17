import { proof } from "@/content";

const { metrics } = proof;

const paidAudienceValues = [20, 27, 34, 43, 54, 67, 82, 97];
const searchTrafficValues = [92, 85, 74, 63, 52, 40, 27, 15];

// Uniform viewBox (~2.4:1). Default preserveAspectRatio keeps circles round.
const VW = 560;
const VH = 235;
const padX = 12;
const top = 22;
const baseline = 200;

const ACCENT = "#6f7a54";
const DOWN = "#8a887d";

function xFor(index: number, count: number) {
  return padX + (index / (count - 1)) * (VW - padX * 2);
}

function yFor(value: number) {
  return baseline - (value / 100) * (baseline - top);
}

// Catmull-Rom → cubic Bézier for a smooth line through the points.
function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function toPoints(values: number[]) {
  return values.map((v, i) => ({ x: xFor(i, values.length), y: yFor(v) }));
}

export function HeroMetricsPanel() {
  const paidPoints = toPoints(paidAudienceValues);
  const searchPoints = toPoints(searchTrafficValues);

  const paidLast = paidPoints[paidPoints.length - 1];
  const searchLast = searchPoints[searchPoints.length - 1];

  const paidLine = smoothPath(paidPoints);
  const searchLine = smoothPath(searchPoints);
  const paidArea = `${paidLine} L ${paidLast.x.toFixed(1)} ${baseline} L ${paidPoints[0].x.toFixed(1)} ${baseline} Z`;

  const gridLevels = [0, 1, 2, 3];

  return (
    <div className="overflow-hidden rounded-3xl border border-hairline bg-[#f3f1eb]/80 shadow-[0_2px_4px_-2px_rgba(20,20,15,0.12),0_24px_48px_-24px_rgba(20,20,15,0.28),0_48px_96px_-40px_rgba(20,20,15,0.32)] ring-1 ring-white/40 backdrop-blur">
      <div className="flex items-center justify-between border-b border-hairline px-7 py-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-muted-soft uppercase">
            {metrics.label}
          </p>
          <p className="mt-1.5 font-heading text-xl font-semibold tracking-[-0.01em]">
            {metrics.title}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
          <span
            className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden
          />
          {metrics.liveLabel}
        </span>
      </div>

      <div className="px-7 py-7">
        <div className="mb-4 flex items-end justify-between">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted-soft uppercase">
            {metrics.rangeLabel}
          </p>
        </div>

        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          className="w-full text-foreground"
          aria-label={metrics.chartAriaLabel}
          role="img"
        >
          <defs>
            <linearGradient id="paidFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ACCENT} stopOpacity="0.22" />
              <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* horizontal gridlines */}
          {gridLevels.map((i) => {
            const y = top + i * ((baseline - top) / 3);
            return (
              <line
                key={i}
                x1={padX}
                y1={y}
                x2={VW - padX}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.07"
              />
            );
          })}

          {/* baseline */}
          <line
            x1={padX}
            y1={baseline}
            x2={VW - padX}
            y2={baseline}
            stroke="currentColor"
            strokeOpacity="0.16"
          />

          <path d={paidArea} fill="url(#paidFill)" />

          {/* search traffic — declining */}
          <path
            d={searchLine}
            fill="none"
            stroke={DOWN}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="5 5"
          />

          {/* paid audience — rising */}
          <path
            d={paidLine}
            fill="none"
            stroke={ACCENT}
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* endpoints */}
          <circle
            cx={searchLast.x}
            cy={searchLast.y}
            r={4}
            fill="var(--background)"
            stroke={DOWN}
            strokeWidth="2"
          />
          <circle cx={paidLast.x} cy={paidLast.y} r={10} fill={ACCENT} opacity={0.16} />
          <circle
            cx={paidLast.x}
            cy={paidLast.y}
            r={5}
            fill="#16160f"
            stroke="var(--background)"
            strokeWidth="2.5"
          />
        </svg>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11px] font-medium text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-5 rounded-full bg-accent" aria-hidden />
            {metrics.paidLegend}
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="h-0.5 w-5 rounded-full"
              style={{
                backgroundImage: `repeating-linear-gradient(to right, ${DOWN} 0 4px, transparent 4px 8px)`,
              }}
              aria-hidden
            />
            {metrics.searchLegend}
          </span>
        </div>
      </div>

      <p className="border-t border-hairline px-7 py-3.5 font-mono text-[10px] tracking-[0.06em] text-muted-soft">
        {metrics.footnote}
      </p>
    </div>
  );
}
