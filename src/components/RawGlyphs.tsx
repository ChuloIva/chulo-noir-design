import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/* Minimal technical SVG glyphs, hairline rules, side margin patterning, and darkroom plates. */

export const MarginPattern = () => (
  <div
    className="pointer-events-none fixed inset-0 hidden lg:block overflow-hidden select-none"
    aria-hidden="true"
  >
    {/* Left subtle margin lattice + vernier scale */}
    <svg
      className="absolute left-0 top-0 h-full w-[calc((100vw-68ch)/2-1rem)] max-w-[320px] text-muted-foreground"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="margin-grid-l"
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M36 0H0V36"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.16"
          />
          <path
            d="M18 15.5V20.5M15.5 18H20.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.65"
            opacity="0.24"
          />
        </pattern>
        <pattern
          id="margin-ticks-l"
          width="24"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="10" y2="0" stroke="currentColor" strokeWidth="0.8" opacity="0.32" />
          <line x1="0" y1="18" x2="5" y2="18" stroke="currentColor" strokeWidth="0.6" opacity="0.2" />
          <line x1="0" y1="36" x2="8" y2="36" stroke="hsl(var(--primary))" strokeWidth="0.85" opacity="0.4" />
          <line x1="0" y1="54" x2="5" y2="54" stroke="currentColor" strokeWidth="0.6" opacity="0.2" />
        </pattern>
        <linearGradient id="margin-fade-l" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="55%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="margin-mask-l">
          <rect width="100%" height="100%" fill="url(#margin-fade-l)" />
        </mask>
      </defs>
      <g mask="url(#margin-mask-l)">
        <rect width="100%" height="100%" fill="url(#margin-grid-l)" />
        <rect x="14" y="0" width="24" height="100%" fill="url(#margin-ticks-l)" />
      </g>
    </svg>

    {/* Right subtle margin lattice + mirrored vernier scale */}
    <svg
      className="absolute right-0 top-0 h-full w-[calc((100vw-68ch)/2-1rem)] max-w-[320px] text-muted-foreground"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="margin-grid-r"
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0H36V36"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.16"
          />
          <path
            d="M18 15.5V20.5M15.5 18H20.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.65"
            opacity="0.24"
          />
        </pattern>
        <linearGradient id="margin-fade-r" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="55%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="margin-mask-r">
          <rect width="100%" height="100%" fill="url(#margin-fade-r)" />
        </mask>
      </defs>
      <g mask="url(#margin-mask-r)">
        <rect width="100%" height="100%" fill="url(#margin-grid-r)" />
      </g>
    </svg>
    <svg className="absolute right-3.5 top-0 h-full w-6 text-muted-foreground">
      <defs>
        <pattern
          id="margin-ticks-r"
          width="24"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <line x1="14" y1="0" x2="24" y2="0" stroke="currentColor" strokeWidth="0.8" opacity="0.32" />
          <line x1="19" y1="18" x2="24" y2="18" stroke="currentColor" strokeWidth="0.6" opacity="0.2" />
          <line x1="16" y1="36" x2="24" y2="36" stroke="hsl(var(--primary))" strokeWidth="0.85" opacity="0.4" />
          <line x1="19" y1="54" x2="24" y2="54" stroke="currentColor" strokeWidth="0.6" opacity="0.2" />
        </pattern>
      </defs>
      <rect width="24" height="100%" fill="url(#margin-ticks-r)" />
    </svg>
  </div>
);

/* Sleek darkroom masthead SVG: dual-pole interference rings & orthogonal projection axis. */
export const HeaderBanner = () => {
  const { leftArcs, rightArcs, ticks } = useMemo(() => {
    const lRadii = [18, 34, 52, 74, 98, 126, 158, 194, 234];
    const rRadii = [14, 28, 44, 62, 84, 108, 136, 168, 204, 244];
    const tks: { x: number; major: boolean }[] = [];
    for (let x = 24; x <= 696; x += 16) {
      tks.push({ x, major: (x - 24) % 80 === 0 });
    }
    return { leftArcs: lRadii, rightArcs: rRadii, ticks: tks };
  }, []);

  return (
    <div className="relative border border-border bg-[#0d0c0b] overflow-hidden mb-6">
      <CornerMark className="absolute top-1.5 left-1.5 text-muted-foreground/50 z-10" />
      <CornerMark className="absolute top-1.5 right-1.5 text-muted-foreground/50 z-10" />
      <CornerMark className="absolute bottom-1.5 left-1.5 text-muted-foreground/50 z-10" />
      <CornerMark className="absolute bottom-1.5 right-1.5 text-muted-foreground/50 z-10" />

      <svg
        viewBox="0 0 720 118"
        className="w-full h-auto block"
        role="img"
        aria-label="Dual-pole geometric interference field and projection axis"
      >
        <defs>
          <filter id="header-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <radialGradient id="pole-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.22" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Faint horizontal datum + calibration ticks */}
        <line
          x1="0"
          y1="59"
          x2="720"
          y2="59"
          stroke="hsl(var(--border))"
          strokeWidth="0.75"
          opacity="0.85"
        />
        {ticks.map((t) => (
          <line
            key={t.x}
            x1={t.x}
            y1={t.major ? 53 : 56.5}
            x2={t.x}
            y2={t.major ? 65 : 61.5}
            stroke="hsl(var(--muted-foreground))"
            strokeWidth="0.7"
            opacity={t.major ? 0.45 : 0.2}
          />
        ))}

        {/* Left pole: surface / persona concentric shells */}
        <g fill="none" stroke="hsl(var(--foreground))">
          {leftArcs.map((r, i) => (
            <circle
              key={`l-${r}`}
              cx="196"
              cy="59"
              r={r}
              strokeWidth={i === 2 ? "0.95" : "0.65"}
              strokeOpacity={Math.max(0.08, 0.34 - i * 0.028)}
              strokeDasharray={i % 3 === 1 ? "2 3" : undefined}
            />
          ))}
        </g>

        {/* Right pole: latent / circuit concentric shells */}
        <circle cx="516" cy="59" r="92" fill="url(#pole-glow)" />
        <g fill="none">
          {rightArcs.map((r, i) => {
            const isPrimary = i === 1 || i === 4;
            return (
              <circle
                key={`r-${r}`}
                cx="516"
                cy="59"
                r={r}
                stroke={isPrimary ? "hsl(var(--primary))" : "hsl(var(--foreground))"}
                strokeWidth={isPrimary ? "1" : "0.65"}
                strokeOpacity={isPrimary ? 0.65 : Math.max(0.08, 0.32 - i * 0.024)}
                strokeDasharray={i % 4 === 2 ? "3 3" : undefined}
              />
            );
          })}
        </g>

        {/* Terracotta vector bridge connecting the two poles */}
        <line
          x1="196"
          y1="59"
          x2="516"
          y2="59"
          stroke="hsl(var(--primary))"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />

        {/* Interference midpoint vertical slit */}
        <line
          x1="356"
          y1="14"
          x2="356"
          y2="104"
          stroke="hsl(var(--foreground))"
          strokeWidth="0.7"
          strokeDasharray="2 3"
          opacity="0.4"
        />

        {/* Pole markers */}
        <circle cx="196" cy="59" r="2.6" fill="hsl(var(--background))" stroke="hsl(var(--foreground))" strokeWidth="1.1" />
        <circle cx="516" cy="59" r="3" fill="hsl(var(--primary))" />
        <circle cx="356" cy="59" r="2" fill="hsl(var(--primary))" opacity="0.7" />

        {/* Micro technical annotations */}
        <text
          x="16"
          y="107"
          fill="hsl(var(--muted-foreground))"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          opacity="0.65"
        >
          CHULO / LAB NOTES
        </text>
        <text
          x="656"
          y="107"
          fill="hsl(var(--primary))"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          opacity="0.8"
        >
          Δh · 0.96
        </text>

        {/* Subtle analog grain */}
        <rect
          width="720"
          height="118"
          filter="url(#header-grain)"
          opacity="0.06"
          style={{ mixBlendMode: "screen" }}
        />
      </svg>
    </div>
  );
};

export const CornerMark = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 9 9"
    width="9"
    height="9"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M4.5 0V9M0 4.5H9"
      stroke="currentColor"
      strokeWidth="0.9"
      fill="none"
    />
  </svg>
);

export const ScaleRule = () => (
  <svg
    viewBox="0 0 600 10"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="w-full h-[10px] text-border block"
  >
    <line x1="0" y1="5" x2="600" y2="5" stroke="currentColor" strokeWidth="1" />
    {[0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600].map((x, i) => (
      <line
        key={x}
        x1={x}
        y1={i % 5 === 0 ? 1 : 3}
        x2={x}
        y2={i % 5 === 0 ? 9 : 7}
        stroke="currentColor"
        strokeWidth="1"
        opacity={i % 5 === 0 ? 0.95 : 0.55}
      />
    ))}
  </svg>
);

/* Full-bleed borderless darkroom masthead:
   - Stretches edge-to-edge, dissolving into bg-background and connecting with the side margins
   - Animates a slow training-loss curve burning down from high loss to convergence
   - Pointer move scrubs the live step & loss cursor directly */
export const LatentMasthead = ({ children }: { children: React.ReactNode }) => {
  const [autoT, setAutoT] = useState<number>(0.06);
  const [hoverT, setHoverT] = useState<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0.06);
  const isHoveringRef = useRef<boolean>(false);

  const W = 1440;
  const H = 310;

  // Deterministic loss curve y(t): high on left (y≈34), steep initial drop,
  // brief plateau/grokking inflection around t≈0.38, burning down to noisy floor (y≈232).
  const lossY = useCallback((t: number) => {
    const decay = Math.exp(-3.4 * t);
    const plateau = Math.exp(-Math.pow((t - 0.36) / 0.11, 2)) * 22;
    const dip = Math.exp(-Math.pow((t - 0.72) / 0.14, 2)) * 10;
    const jitter =
      (Math.sin(t * 95) * 4.2 +
        Math.cos(t * 163) * 2.4 +
        Math.sin(t * 271) * 1.4) *
      (0.35 + 0.65 * Math.exp(-1.4 * t));
    return 232 - decay * 194 - plateau + dip + jitter;
  }, []);

  // Smoothed EMA trace of the same loss curve (no mini-batch jitter)
  const emaY = useCallback((t: number) => {
    const decay = Math.exp(-3.4 * t);
    const plateau = Math.exp(-Math.pow((t - 0.36) / 0.11, 2)) * 22;
    const dip = Math.exp(-Math.pow((t - 0.72) / 0.14, 2)) * 10;
    return 232 - decay * 194 - plateau + dip;
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      progressRef.current = 0.76;
      setAutoT(0.76);
      return;
    }

    let lastTime = performance.now();
    let lastEmit = lastTime;
    let holdUntil = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (!isHoveringRef.current) {
        if (holdUntil > 0) {
          if (now >= holdUntil) {
            progressRef.current = 0.03;
            holdUntil = 0;
            lastEmit = now;
            setAutoT(progressRef.current);
          }
        } else {
          // Fast initial descent that decelerates exponentially up to the title (~t=0.30),
          // then settles into the slow ambient crawl toward the asymptotic floor
          const t = progressRef.current;
          const speed = 0.28 * Math.exp(-t / 0.095) + (0.009 - t * 0.0035);
          progressRef.current += dt * speed;
          if (progressRef.current >= 0.94) {
            progressRef.current = 0.94;
            holdUntil = now + 4000;
            lastEmit = now;
            setAutoT(progressRef.current);
          } else if (now - lastEmit >= 16) {
            lastEmit = now;
            setAutoT(progressRef.current);
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const { ridges, emaPath, lossPath, lossAreaPath } = useMemo(() => {
    const cols = 220;
    const rows = 18;
    const ridgeList: { d: string; opacity: number; accent: boolean }[] = [];

    for (let r = 0; r < rows; r++) {
      const yBase = 88 + r * 11.2;
      const pts: string[] = [];
      for (let c = 0; c <= cols; c++) {
        const t = c / cols;
        const x = t * W;
        const env1 = Math.exp(-Math.pow((t - 0.54) / 0.14, 2));
        const env2 = Math.exp(-Math.pow((t - 0.75) / 0.095, 2));
        const env3 = Math.exp(-Math.pow((t - 0.34) / 0.1, 2));
        const env4 = Math.exp(-Math.pow((t - 0.88) / 0.08, 2));
        const rowWeight = Math.sin((r / (rows - 1)) * Math.PI);
        const ripple =
          Math.sin(t * 32 + r * 0.55) * 1.35 +
          Math.cos(t * 61 - r * 0.8) * 0.6;
        const amp =
          (env1 * 38 + env2 * 26 + env3 * 13 + env4 * 14) *
            (0.32 + 0.68 * rowWeight) +
          ripple * (0.4 + 0.6 * rowWeight);
        const y = yBase - amp;
        pts.push(`${c === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      const isAccent = r === 10;
      ridgeList.push({
        d: pts.join(" "),
        opacity: isAccent ? 0.55 : 0.12 + (r / rows) * 0.2,
        accent: isAccent,
      });
    }

    const ePts: string[] = [];
    const lPts: string[] = [];
    for (let c = 0; c <= cols; c++) {
      const t = c / cols;
      const x = t * W;
      ePts.push(`${c === 0 ? "M" : "L"}${x.toFixed(1)} ${emaY(t).toFixed(1)}`);
      lPts.push(`${c === 0 ? "M" : "L"}${x.toFixed(1)} ${lossY(t).toFixed(1)}`);
    }

    const lPath = lPts.join(" ");
    const areaPath = `${lPath} L${W} ${H} L0 ${H} Z`;

    return {
      ridges: ridgeList,
      emaPath: ePts.join(" "),
      lossPath: lPath,
      lossAreaPath: areaPath,
    };
  }, [emaY, lossY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const raw = (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0.03, Math.min(0.96, raw));
    isHoveringRef.current = true;
    progressRef.current = clamped;
    setHoverT(clamped);
  };

  const handlePointerLeave = () => {
    isHoveringRef.current = false;
    setHoverT(null);
  };

  const hovering = hoverT !== null;
  const activeT = hoverT ?? autoT;
  const px = activeT * W;
  const pyLoss = lossY(activeT);
  const pyEma = emaY(activeT);
  const stepK = activeT * 12.8;
  // Map y (34..232) -> realistic cross-entropy loss (3.40..0.38)
  const lossVal = Math.max(0.32, 0.38 + ((232 - pyLoss) / 198) * 3.02);

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-hidden pt-10 md:pt-14 pb-2"
    >
      {/* Full-bleed borderless SVG dissolved seamlessly into bg-background */}
      <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          <defs>
            <filter id="masthead-grain" x="0" y="0" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            {/* Vertical dissolve: crisp through middle, fades smoothly to 0 at bottom */}
            <linearGradient id="mh-fade-v" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.68" />
              <stop offset="16%" stopColor="white" stopOpacity="1" />
              <stop offset="72%" stopColor="white" stopOpacity="0.92" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>

            {/* Subtle horizontal edge blend so it flows right into the side margins */}
            <linearGradient id="mh-fade-h" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0.25" />
              <stop offset="10%" stopColor="white" stopOpacity="0.95" />
              <stop offset="90%" stopColor="white" stopOpacity="0.95" />
              <stop offset="100%" stopColor="white" stopOpacity="0.25" />
            </linearGradient>

            {/* Under-curve ember wash that burns down with the loss */}
            <linearGradient id="loss-ember-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.16" />
              <stop offset="65%" stopColor="hsl(var(--primary))" stopOpacity="0.03" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>

            <mask id="mh-mask-v">
              <rect width={W} height={H} fill="url(#mh-fade-v)" />
            </mask>
            <mask id="mh-mask-h">
              <rect width={W} height={H} fill="url(#mh-fade-h)" />
            </mask>

            {/* Progressive clip revealing the burned loss curve up to the live step */}
            <clipPath id="loss-burn-clip">
              <rect x="0" y="0" width={px} height={H} />
            </clipPath>

            {/* Subtle warm ember glow tracking the burning frontier */}
            <radialGradient
              id="probe-halo"
              cx={px}
              cy={pyLoss}
              r="155"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={hovering ? 0.28 : 0.2} />
              <stop offset="45%" stopColor="hsl(var(--primary))" stopOpacity="0.06" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g mask="url(#mh-mask-v)">
            <g mask="url(#mh-mask-h)">
              {/* Vertical step gridlines across full viewport */}
              {[180, 360, 540, 720, 900, 1080, 1260].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2={H}
                  stroke="hsl(var(--border))"
                  strokeWidth="0.75"
                  strokeDasharray="2 4"
                  opacity="0.7"
                />
              ))}

              {/* Asymptotic floor datum */}
              <line
                x1="0"
                y1="234"
                x2={W}
                y2="234"
                stroke="hsl(var(--border))"
                strokeWidth="0.75"
                strokeDasharray="3 4"
                opacity="0.55"
              />

              {/* Stacked loss-landscape ridges */}
              {ridges.map((r, i) => (
                <path
                  key={i}
                  d={r.d}
                  fill="none"
                  stroke={r.accent ? "hsl(var(--primary))" : "hsl(var(--foreground))"}
                  strokeWidth={r.accent ? "1" : "0.75"}
                  strokeOpacity={r.opacity}
                />
              ))}

              {/* Faint unburned future trajectory ghost */}
              <path
                d={emaPath}
                fill="none"
                stroke="hsl(var(--foreground))"
                strokeWidth="0.9"
                strokeDasharray="3 4"
                strokeOpacity="0.16"
              />

              {/* Burned portion of the loss curve + warm ember under-wash */}
              <g clipPath="url(#loss-burn-clip)">
                <path d={lossAreaPath} fill="url(#loss-ember-fill)" />
                {/* Raw noisy stochastic loss trace */}
                <path
                  d={lossPath}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1.05"
                  strokeOpacity="0.52"
                />
                {/* Smoothed EMA loss descent */}
                <path
                  d={emaPath}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1.7"
                  strokeOpacity="0.92"
                />
              </g>

              {/* Live burning ember radial glow */}
              <rect width={W} height={H} fill="url(#probe-halo)" />

              {/* Live vertical step cursor */}
              <line
                x1={px}
                y1="14"
                x2={px}
                y2={H - 12}
                stroke="hsl(var(--primary))"
                strokeWidth="0.8"
                strokeOpacity={hovering ? 0.65 : 0.35}
                strokeDasharray="2 3"
              />

              {/* Burning tip dot & ember rings */}
              <circle
                cx={px}
                cy={pyEma}
                r={hovering ? "13" : "10"}
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="0.8"
                strokeOpacity={hovering ? 0.55 : 0.35}
              />
              <circle
                cx={px}
                cy={pyEma}
                r="5.2"
                fill="hsl(var(--primary))"
                fillOpacity="0.28"
              />
              <circle cx={px} cy={pyEma} r="3.2" fill="hsl(var(--primary))" />
              <circle cx={px} cy={pyEma} r="1.3" fill="hsl(var(--foreground))" />

              {/* Subtle analog grain */}
              <rect
                width={W}
                height={H}
                filter="url(#masthead-grain)"
                opacity="0.055"
                style={{ mixBlendMode: "screen" }}
              />
            </g>
          </g>
        </svg>

        {/* Soft bottom & text-side gradient scrim for effortless legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--background) / 0.35) 0%, hsl(var(--background) / 0.12) 42%, hsl(var(--background) / 0.88) 86%, hsl(var(--background)) 100%)",
          }}
        />
      </div>

      {/* Centered masthead content overlaid inside the full-bleed field */}
      <div className="relative z-10 mx-auto max-w-[68ch] px-6 pt-28 sm:pt-36 md:pt-44">
        <div className="flex justify-end font-mono text-[10px] tracking-[0.14em] uppercase mb-3">
          <span className="text-primary/90 tabular-nums">
            STEP {stepK.toFixed(1).padStart(4, "0")}K · LOSS {lossVal.toFixed(3)}
          </span>
        </div>
        {children}
      </div>
    </section>
  );
};

/* 01 — Containment circle & trapped probe vector */
export const HoneypotGlyph = () => (
  <svg viewBox="0 0 36 24" width="36" height="24" aria-hidden="true" className="block">
    <circle
      cx="22"
      cy="12"
      r="9"
      fill="none"
      stroke="hsl(var(--muted-foreground))"
      strokeWidth="0.9"
      strokeDasharray="2 2"
      opacity="0.7"
    />
    <circle
      cx="22"
      cy="12"
      r="4.2"
      fill="none"
      stroke="hsl(var(--foreground))"
      strokeWidth="0.9"
      opacity="0.85"
    />
    <path
      d="M2 12H13M10.5 9.5L13 12L10.5 14.5"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="1.1"
      strokeLinecap="square"
    />
    <circle cx="22" cy="12" r="1.4" fill="hsl(var(--primary))" />
  </svg>
);

/* 02 — SwiGLU two-input AND gate into quiet subspace */
export const CircuitGlyph = () => (
  <svg viewBox="0 0 36 24" width="36" height="24" aria-hidden="true" className="block">
    <path
      d="M2 6H12L17 12M2 18H12L17 12"
      fill="none"
      stroke="hsl(var(--foreground))"
      strokeWidth="0.95"
      opacity="0.78"
    />
    <line
      x1="17"
      y1="12"
      x2="34"
      y2="12"
      stroke="hsl(var(--primary))"
      strokeWidth="1.15"
    />
    <circle
      cx="17"
      cy="12"
      r="2.6"
      fill="hsl(var(--background))"
      stroke="hsl(var(--primary))"
      strokeWidth="1.1"
    />
    <circle cx="2" cy="6" r="1.2" fill="hsl(var(--muted-foreground))" />
    <circle cx="2" cy="18" r="1.2" fill="hsl(var(--muted-foreground))" />
    <circle cx="34" cy="12" r="1.3" fill="hsl(var(--primary))" />
  </svg>
);

/* 03 — Surface self-report inverting against latent state */
export const MaskingGlyph = () => (
  <svg viewBox="0 0 36 24" width="36" height="24" aria-hidden="true" className="block">
    <line
      x1="2"
      y1="12"
      x2="34"
      y2="12"
      stroke="hsl(var(--border))"
      strokeWidth="0.9"
      strokeDasharray="1.5 2"
    />
    <path
      d="M2 14 C10 13, 15 11, 20 8 C25 5, 29 4, 34 4"
      fill="none"
      stroke="hsl(var(--foreground))"
      strokeWidth="0.95"
      opacity="0.82"
    />
    <path
      d="M2 14 C10 13, 15 11, 20 13 C25 16, 29 19, 34 20"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="1.15"
    />
    <line
      x1="19"
      y1="3"
      x2="19"
      y2="21"
      stroke="hsl(var(--muted-foreground))"
      strokeWidth="0.7"
      opacity="0.45"
    />
  </svg>
);
