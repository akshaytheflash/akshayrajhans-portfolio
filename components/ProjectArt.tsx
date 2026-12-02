import type { ReactElement } from "react";

const BONE = "#eceae4";

/** Closed polar curve — an abstract stand-in for procedural mesh geometry. */
function starPath(cx: number, cy: number, r: number, lobes: number, depth: number) {
  const steps = 180;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rr = r * (1 + depth * Math.cos(lobes * t));
    const x = cx + Math.cos(t) * rr;
    const y = cy + Math.sin(t) * rr;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

const RANKS = [
  { y: 75, w: 150 },
  { y: 113, w: 124 },
  { y: 151, w: 104 },
  { y: 189, w: 84 },
  { y: 227, w: 64 },
];

function DocSearch({ accent }: { accent: string }) {
  return (
    <>
      {/* two retrieval sources */}
      {[58, 166].map((y) => (
        <g key={y}>
          <rect x="36" y={y} width="150" height="88" rx="5" stroke={BONE} strokeOpacity="0.16" />
          <line x1="52" y1={y + 18} x2="172" y2={y + 18} stroke={BONE} strokeOpacity="0.26" />
          <line x1="52" y1={y + 34} x2="156" y2={y + 34} stroke={BONE} strokeOpacity="0.13" />
          <line x1="52" y1={y + 50} x2="166" y2={y + 50} stroke={BONE} strokeOpacity="0.13" />
          <line x1="52" y1={y + 68} x2="132" y2={y + 68} stroke={BONE} strokeOpacity="0.13" />
        </g>
      ))}

      {/* fusion paths into the ranked list */}
      <path
        d="M186 102 C 240 102 246 75 292 75"
        stroke={accent}
        strokeOpacity="0.35"
        strokeDasharray="4 5"
      />
      <path
        d="M186 210 C 240 210 246 151 292 151"
        stroke={accent}
        strokeOpacity="0.6"
        strokeDasharray="4 5"
      />

      {/* ranked passages — rank 1 highlighted */}
      {RANKS.map((r, i) => (
        <g key={r.y}>
          <line
            x1="302"
            y1={r.y}
            x2={302 + r.w}
            y2={r.y}
            stroke={i === 0 ? accent : BONE}
            strokeOpacity={i === 0 ? 0.95 : 0.2}
            strokeWidth={i === 0 ? 2 : 1}
          />
          <circle
            cx="292"
            cy={r.y}
            r={i === 0 ? 3.5 : 2}
            fill={i === 0 ? accent : BONE}
            fillOpacity={i === 0 ? 1 : 0.3}
          />
        </g>
      ))}
    </>
  );
}

function KineticForge({ accent }: { accent: string }) {
  return (
    <>
      <line x1="240" y1="36" x2="240" y2="244" stroke={BONE} strokeOpacity="0.1" strokeDasharray="3 6" />
      <line x1="96" y1="146" x2="384" y2="146" stroke={BONE} strokeOpacity="0.07" />

      {/* turntable */}
      <ellipse cx="240" cy="244" rx="122" ry="20" stroke={BONE} strokeOpacity="0.14" />
      <ellipse cx="240" cy="244" rx="94" ry="15" stroke={BONE} strokeOpacity="0.06" />

      <path d={starPath(240, 146, 98, 7, 0.13)} stroke={BONE} strokeOpacity="0.25" />
      <path d={starPath(240, 146, 70, 5, 0.16)} stroke={accent} strokeOpacity="0.75" />
      <path d={starPath(240, 146, 42, 9, 0.1)} stroke={BONE} strokeOpacity="0.2" />

      <circle cx="240" cy="146" r="2.5" fill={accent} />
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle
            key={a}
            cx={240 + Math.cos(a) * 98}
            cy={146 + Math.sin(a) * 98}
            r="2"
            fill={BONE}
            fillOpacity="0.35"
          />
        );
      })}
    </>
  );
}

const SPOKES = [0, 45, 90, 135, 180, 225, 270, 315];
const NODES = [
  { x: 205, y: 102, on: true },
  { x: 96, y: 196, on: false },
  { x: 236, y: 191, on: false },
  { x: 149, y: 79, on: false },
];
const OUTPUT = [
  { y: 78, w: 126 },
  { y: 100, w: 92 },
  { y: 122, w: 138 },
  { y: 144, w: 68 },
  { y: 166, w: 112 },
  { y: 188, w: 80 },
  { y: 210, w: 48 },
];

function AkRecon({ accent }: { accent: string }) {
  return (
    <>
      {/* radar */}
      {[36, 72, 108].map((r) => (
        <circle
          key={r}
          cx="160"
          cy="150"
          r={r}
          stroke={BONE}
          strokeOpacity={r === 108 ? 0.18 : 0.1}
          strokeDasharray={r === 108 ? "3 6" : undefined}
        />
      ))}
      {SPOKES.map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1="160"
            y1="150"
            x2={160 + Math.cos(a) * 108}
            y2={150 + Math.sin(a) * 108}
            stroke={BONE}
            strokeOpacity="0.07"
          />
        );
      })}
      <path d="M160 150 L 214 143 A 108 108 0 0 0 203 98 Z" fill={accent} fillOpacity="0.1" />
      <path d="M160 150 L 203 98" stroke={accent} strokeOpacity="0.55" />

      {NODES.map((n) => (
        <g key={`${n.x}-${n.y}`}>
          {n.on && <circle cx={n.x} cy={n.y} r="7" stroke={accent} strokeOpacity="0.6" />}
          <circle cx={n.x} cy={n.y} r="2.5" fill={n.on ? accent : BONE} fillOpacity={n.on ? 1 : 0.35} />
        </g>
      ))}

      {/* console output */}
      {OUTPUT.map((l, i) => (
        <g key={l.y}>
          <rect x="300" y={l.y - 3} width="5" height="6" fill={i === 0 ? accent : BONE} fillOpacity={i === 0 ? 0.9 : 0.22} />
          <line
            x1="314"
            y1={l.y}
            x2={314 + l.w}
            y2={l.y}
            stroke={i === 0 ? accent : BONE}
            strokeOpacity={i === 0 ? 0.7 : 0.18}
          />
        </g>
      ))}
    </>
  );
}

const CELL_W = 22;
const CELL_H = 16;
const GAP_X = 10;
const GAP_Y = 10;
const GRID_X = 48;
const GRID_Y = 103;
const HIT = { col: 5, row: 2 };

function HashCracker({ accent }: { accent: string }) {
  const hitX = GRID_X + HIT.col * (CELL_W + GAP_X) + CELL_W / 2;
  const hitY = GRID_Y + HIT.row * (CELL_H + GAP_Y) + CELL_H / 2;

  return (
    <>
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => {
          const hit = row === HIT.row && col === HIT.col;
          const warm = col === HIT.col;
          return (
            <rect
              key={`${row}-${col}`}
              x={GRID_X + col * (CELL_W + GAP_X)}
              y={GRID_Y + row * (CELL_H + GAP_Y)}
              width={CELL_W}
              height={CELL_H}
              rx="2"
              fill={hit ? accent : "none"}
              fillOpacity={hit ? 0.85 : 0}
              stroke={warm ? accent : BONE}
              strokeOpacity={hit ? 1 : warm ? 0.35 : 0.18}
            />
          );
        }),
      )}

      <circle cx={hitX} cy={hitY} r="19" stroke={accent} strokeOpacity="0.65" />
      <line x1={hitX + 19} y1={hitY} x2="326" y2={hitY} stroke={accent} strokeOpacity="0.4" strokeDasharray="4 4" />

      {/* resolved bucket */}
      <rect x="330" y="118" width="114" height="90" rx="5" stroke={BONE} strokeOpacity="0.18" />
      <line x1="346" y1="140" x2="410" y2="140" stroke={BONE} strokeOpacity="0.26" />
      <line x1="346" y1="158" x2="428" y2="158" stroke={accent} strokeOpacity="0.75" />
      <line x1="346" y1="176" x2="392" y2="176" stroke={BONE} strokeOpacity="0.2" />
      <circle cx="420" cy="190" r="3" fill={accent} />
    </>
  );
}

function Resumit({ accent }: { accent: string }) {
  const r = 46;
  const c = 2 * Math.PI * r;

  return (
    <>
      {/* pages */}
      <rect x="120" y="48" width="190" height="212" rx="6" stroke={BONE} strokeOpacity="0.08" />
      <rect x="102" y="60" width="190" height="212" rx="6" stroke={BONE} strokeOpacity="0.22" />
      <path d="M258 60 H274 L292 78 V96" stroke={BONE} strokeOpacity="0.22" />

      <rect x="120" y="82" width="74" height="9" rx="2" fill={accent} fillOpacity="0.85" />
      <line x1="120" y1="104" x2="262" y2="104" stroke={BONE} strokeOpacity="0.16" />

      {[
        { y: 126, w: 152 },
        { y: 140, w: 132 },
        { y: 154, w: 160 },
        { y: 168, w: 108 },
      ].map((l) => (
        <line key={l.y} x1="120" y1={l.y} x2={120 + l.w} y2={l.y} stroke={BONE} strokeOpacity="0.14" />
      ))}

      {/* scored sections */}
      {[
        { y: 200, w: 118, on: true },
        { y: 220, w: 92, on: false },
        { y: 240, w: 136, on: false },
      ].map((s) => (
        <g key={s.y}>
          <rect x="120" y={s.y} width="150" height="6" rx="3" fill={BONE} fillOpacity="0.1" />
          <rect
            x="120"
            y={s.y}
            width={s.w}
            height="6"
            rx="3"
            fill={s.on ? accent : BONE}
            fillOpacity={s.on ? 0.9 : 0.28}
          />
        </g>
      ))}

      {/* score dial */}
      <circle cx="382" cy="152" r={r} stroke={BONE} strokeOpacity="0.12" />
      <circle
        cx="382"
        cy="152"
        r={r}
        stroke={accent}
        strokeOpacity="0.8"
        strokeLinecap="round"
        strokeDasharray={`${c * 0.72} ${c}`}
        transform="rotate(-90 382 152)"
      />
      <line x1="358" y1="152" x2="406" y2="152" stroke={BONE} strokeOpacity="0.3" />
      <line x1="366" y1="164" x2="398" y2="164" stroke={BONE} strokeOpacity="0.18" />
    </>
  );
}

const ART: Record<string, (p: { accent: string }) => ReactElement> = {
  docsearch: DocSearch,
  "kinetic-forge": KineticForge,
  akrecon: AkRecon,
  hashcracker: HashCracker,
  resumit: Resumit,
};

/**
 * Abstract, per-project diagram used in place of a screenshot. Each motif is
 * drawn from the project's actual mechanics (rank fusion, procedural mesh,
 * recon sweep, hash buckets, scored sections) — nothing here pretends to be a
 * real capture of the running product.
 */
export default function ProjectArt({
  id,
  accent = "#E8A33D",
  className = "",
}: {
  id: string;
  accent?: string;
  className?: string;
}) {
  const Art = ART[id] ?? DocSearch;

  return (
    <div aria-hidden className={`relative ${className}`}>
      <svg viewBox="0 0 480 300" fill="none" className="h-auto w-full" role="presentation">
        <Art accent={accent} />
      </svg>
    </div>
  );
}
