import { useMemo } from "react";

/* HeroField — a generative flow-field of streamlines.
   The site is about tracing what flows through a model: residual streams,
   steering vectors, representations bending around a concept. So the art is
   literally that — thin contour lines integrated through a smooth vector
   field, curving around a single focal attractor. Deterministic (seeded),
   static, drawn once. It sits behind the page, faded at the text edge. */

const W = 1200;
const H = 820;

// focal "attractor" the field swirls around — off to the right, behind nothing.
const FX = 880;
const FY = 300;

// cheap deterministic value-noise so the field is smooth but not a plain grid.
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const smooth = (t: number) => t * t * (3 - 2 * t);
const noise = (x: number, y: number) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = smooth(x - xi);
  const yf = smooth(y - yi);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return (a + (b - a) * xf) * (1 - yf) + (c + (d - c) * xf) * yf;
};

// angle of the flow at a point: smooth noise + a swirl pulling around the focus.
const angleAt = (x: number, y: number) => {
  const base = noise(x / 260, y / 260) * Math.PI * 2.4;
  const wave = Math.sin(y / 190 + x / 520) * 0.6;
  const dx = x - FX;
  const dy = y - FY;
  const r = Math.hypot(dx, dy) + 1;
  const swirl = (Math.atan2(dy, dx) + Math.PI / 2) * Math.min(1, 240 / r) * 0.9;
  return base + wave + swirl;
};

type Line = { d: string; accent: boolean; opacity: number };

const buildLines = (): Line[] => {
  const lines: Line[] = [];
  const cols = 26;
  const rows = 20;
  const step = 7;
  const maxSteps = 120;

  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      idx++;
      // jittered seed point, thinned so the field breathes
      const jx = (hash(c * 3.1, r * 7.7) - 0.5) * 46;
      const jy = (hash(c * 9.3, r * 2.4) - 0.5) * 46;
      let x = (c / (cols - 1)) * (W + 120) - 60 + jx;
      let y = (r / (rows - 1)) * (H + 120) - 60 + jy;
      if (hash(c * 12.9, r * 5.3) < 0.28) continue; // sparse dropouts

      const pts: [number, number][] = [[x, y]];
      for (let s = 0; s < maxSteps; s++) {
        const a = angleAt(x, y);
        x += Math.cos(a) * step;
        y += Math.sin(a) * step;
        if (x < -80 || x > W + 80 || y < -80 || y > H + 80) break;
        pts.push([x, y]);
      }
      if (pts.length < 8) continue;

      const d = pts
        .map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`)
        .join(" ");

      // a few lines near the focus get the rust accent; the rest are ink.
      const near = Math.hypot(pts[0][0] - FX, pts[0][1] - FY) < 300;
      const accent = near && hash(idx * 1.7, idx * 0.3) < 0.14;
      const opacity = accent ? 0.5 : 0.18 + hash(idx, idx * 2.1) * 0.16;
      lines.push({ d, accent, opacity });
    }
  }
  return lines;
};

const HeroField = () => {
  const lines = useMemo(buildLines, []);

  return (
    <div className="hero-field pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          {/* fade the whole field out toward the top-left, where the text lives */}
          <radialGradient id="hf-fade" cx="78%" cy="34%" r="82%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="52%" stopColor="white" stopOpacity="0.85" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="hf-mask">
            <rect width={W} height={H} fill="url(#hf-fade)" />
          </mask>
        </defs>

        <g mask="url(#hf-mask)" fill="none" strokeLinecap="round">
          {lines.map((l, i) => (
            <path
              key={i}
              d={l.d}
              stroke={l.accent ? "hsl(14 56% 42%)" : "hsl(194 18% 14%)"}
              strokeWidth={l.accent ? 1.1 : 0.8}
              strokeOpacity={l.opacity}
              vectorEffect="non-scaling-stroke"
              className={l.accent ? "hf-accent" : undefined}
            />
          ))}
          {/* a soft glow at the focal point — the concept everything bends around */}
          <circle cx={FX} cy={FY} r={3.5} fill="hsl(14 56% 42%)" fillOpacity={0.55} />
          <circle cx={FX} cy={FY} r={13} fill="none" stroke="hsl(14 56% 42%)" strokeOpacity={0.28} strokeWidth={0.8} />
        </g>
      </svg>
    </div>
  );
};

export default HeroField;
