import { motion, useReducedMotion } from "framer-motion";

/**
 * Editorial data plates for the project index.
 * Each project gets one generated figure (SVG) drawn from its real numbers,
 * framed like a scientific plate: Fig. label on top, caption beneath.
 * Shapes only — all text is HTML so it inherits the theme and stays legible.
 */

const ease = [0.16, 1, 0.3, 1] as const;

export type FigureKind =
  | "stream"
  | "bars"
  | "hbars"
  | "scatter"
  | "heatmap"
  | "histogram"
  | "multiples"
  | "gauge"
  | "cluster";

export type FigureConfig = {
  kind: FigureKind;
  fig: string;
  caption: string;
  meta?: string;
  value?: string;
  unit?: string;
};

/** Deterministic pseudo-random so the layout never shifts between renders. */
const seeded = (seed: number) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

const W = 320;
const H = 160;
const PAD = 8;

const copper = "hsl(var(--primary))";
const glow = "hsl(var(--primary-glow))";
const teal = "hsl(var(--accent))";
const hair = "var(--rule)";

const polyline = (vals: number[], x0 = PAD, x1 = W - PAD, y0 = PAD + 6, y1 = H - PAD) =>
  vals
    .map((v, i) => {
      const x = x0 + ((x1 - x0) * i) / (vals.length - 1);
      const y = y1 - (y1 - y0) * v;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

const areaPath = (vals: number[]) =>
  `M ${PAD},${H - PAD} L ${polyline(vals).replace(/ /g, " L ")} L ${W - PAD},${H - PAD} Z`;

const smoothPath = (vals: number[]) => {
  const pts = vals.map((v, i) => ({
    x: PAD + ((W - PAD * 2) * i) / (vals.length - 1),
    y: H - PAD - (H - PAD * 2 - 6) * v,
  }));
  let d = `M ${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1];
    const c = pts[i];
    const mx = (p.x + c.x) / 2;
    d += ` C ${mx},${p.y} ${mx},${c.y} ${c.x},${c.y}`;
  }
  return d;
};

/* ── primitives ─────────────────────────────────────────────── */

const Grid = () => (
  <g stroke={hair} strokeWidth="1" opacity="0.7">
    {[0.25, 0.5, 0.75].map((t) => (
      <line key={t} x1={PAD} x2={W - PAD} y1={PAD + (H - PAD * 2) * t} y2={PAD + (H - PAD * 2) * t} />
    ))}
  </g>
);

const Stream = ({ seed, id }: { seed: number; id: string }) => {
  const r = seeded(seed);
  const a = Array.from({ length: 26 }, (_, i) =>
    Math.min(1, Math.max(0.08, 0.3 + i * 0.022 + (r() - 0.45) * 0.34)),
  );
  const b = Array.from({ length: 26 }, (_, i) =>
    Math.min(1, Math.max(0.05, 0.18 + i * 0.012 + (r() - 0.5) * 0.26)),
  );
  const d = smoothPath(a);
  return (
    <g>
      <Grid />
      <motion.path
        d={`${areaPath(a)}`}
        fill={`url(#${id}-fill)`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke={copper}
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease }}
      />
      <motion.path
        d={smoothPath(b)}
        fill="none"
        stroke={teal}
        strokeWidth="1.2"
        strokeDasharray="3 4"
        opacity="0.85"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease, delay: 0.15 }}
      />
      <circle r="3" fill={copper}>
        <animateMotion dur="4.5s" repeatCount="indefinite" path={d} />
      </circle>
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={copper} stopOpacity="0.34" />
          <stop offset="100%" stopColor={copper} stopOpacity="0" />
        </linearGradient>
      </defs>
    </g>
  );
};

const Cluster = ({ reduce }: { reduce: boolean }) => {
  const hub = { x: 160, y: 80 };
  const nodes = [
    { x: 62, y: 38 },
    { x: 160, y: 32 },
    { x: 258, y: 38 },
    { x: 62, y: 122 },
    { x: 160, y: 128 },
    { x: 258, y: 122 },
  ];

  return (
    <g>
      {nodes.map((node, index) => (
        <g key={`link-${index}`}>
          <motion.line
            x1={hub.x}
            y1={hub.y}
            x2={node.x}
            y2={node.y}
            stroke={index % 2 === 0 ? teal : hair}
            strokeWidth="1.2"
            initial={reduce ? false : { pathLength: 0, opacity: 0.35 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: reduce ? 0 : index * 0.08, ease }}
          />
          {!reduce && (
            <circle r="2.2" fill={index % 2 === 0 ? copper : teal}>
              <animateMotion
                dur={`${2.8 + index * 0.25}s`}
                begin={`${index * 0.18}s`}
                repeatCount="indefinite"
                path={`M ${hub.x} ${hub.y} L ${node.x} ${node.y}`}
              />
            </circle>
          )}
        </g>
      ))}

      {nodes.map((node, index) => (
        <motion.g
          key={`node-${index}`}
          initial={reduce ? false : { opacity: 0, scale: 0.75 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: reduce ? 0 : 0.18 + index * 0.07, ease }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <rect
            x={node.x - 16}
            y={node.y - 9}
            width="32"
            height="19"
            rx="2"
            fill="var(--surface-2)"
            stroke={index === 0 ? copper : hair}
            strokeWidth="1.2"
          />
          <line
            x1={node.x - 19}
            y1={node.y + 12}
            x2={node.x + 19}
            y2={node.y + 12}
            stroke={index === 0 ? copper : teal}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx={node.x} cy={node.y} r="1.4" fill={index === 0 ? copper : teal} />
        </motion.g>
      ))}

      <motion.g
        initial={reduce ? false : { opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: reduce ? 0 : 0.25, ease }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <circle cx={hub.x} cy={hub.y} r="17" fill="var(--background)" stroke={copper} strokeWidth="1.4" />
        <circle cx={hub.x} cy={hub.y} r="12" fill="var(--surface-2)" stroke={hair} strokeWidth="1" />
        <circle cx={hub.x - 4} cy={hub.y} r="1.5" fill={teal} />
        <circle cx={hub.x} cy={hub.y} r="1.5" fill={copper} />
        <circle cx={hub.x + 4} cy={hub.y} r="1.5" fill={teal} />
      </motion.g>
    </g>
  );
};

const Bars = ({ seed, highlight }: { seed: number; highlight: number }) => {
  const r = seeded(seed);
  const n = 11;
  const vals = Array.from({ length: n }, (_, i) =>
    Math.min(1, Math.max(0.12, 0.85 - i * 0.055 + (r() - 0.5) * 0.4)),
  );
  const bw = (W - PAD * 2) / n;
  return (
    <g>
      <Grid />
      {vals.map((v, i) => {
        const h = (H - PAD * 2 - 6) * v;
        return (
          <motion.rect
            key={i}
            x={PAD + i * bw + 2}
            y={H - PAD - h}
            width={bw - 4}
            height={h}
            fill={i === highlight ? copper : "var(--surface-2)"}
            stroke={i === highlight ? copper : hair}
            strokeWidth="1"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.045, ease }}
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
          />
        );
      })}
      <line x1={PAD} x2={W - PAD} y1={H - PAD} y2={H - PAD} stroke={hair} strokeWidth="1" />
    </g>
  );
};

const HBars = ({ seed }: { seed: number }) => {
  const r = seeded(seed);
  const rows = 6;
  const rh = (H - PAD * 2) / rows;
  const vals = Array.from({ length: rows }, (_, i) =>
    Math.min(1, Math.max(0.18, 0.95 - i * 0.12 + (r() - 0.5) * 0.18)),
  );
  return (
    <g>
      {vals.map((v, i) => (
        <g key={i}>
          <rect
            x={PAD}
            y={PAD + i * rh + 3}
            width={W - PAD * 2}
            height={rh - 6}
            fill="var(--surface-2)"
            opacity="0.5"
          />
          <motion.rect
            x={PAD}
            y={PAD + i * rh + 3}
            height={rh - 6}
            fill={i === 0 ? copper : "var(--border-strong)"}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.06, ease }}
            style={{ transformBox: "fill-box", transformOrigin: "left" }}
            width={(W - PAD * 2) * v}
          />
        </g>
      ))}
    </g>
  );
};

const Scatter = ({ seed }: { seed: number }) => {
  const r = seeded(seed);
  const pts = Array.from({ length: 34 }, () => {
    const x = 0.06 + r() * 0.88;
    const y = Math.min(0.96, Math.max(0.05, 0.16 + x * 0.66 + (r() - 0.5) * 0.42));
    return { x, y };
  });
  return (
    <g>
      <Grid />
      <motion.line
        x1={PAD + (W - PAD * 2) * 0.05}
        y1={H - PAD - (H - PAD * 2) * 0.18}
        x2={PAD + (W - PAD * 2) * 0.95}
        y2={H - PAD - (H - PAD * 2) * 0.84}
        stroke={copper}
        strokeWidth="1.2"
        strokeDasharray="4 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease, delay: 0.3 }}
      />
      {pts.map((p, i) => (
        <motion.circle
          key={i}
          cx={PAD + (W - PAD * 2) * p.x}
          cy={H - PAD - (H - PAD * 2) * p.y}
          r={i % 7 === 0 ? 3 : 2}
          fill={i % 7 === 0 ? copper : teal}
          opacity={i % 7 === 0 ? 0.95 : 0.55}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: i % 7 === 0 ? 0.95 : 0.55, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.025, ease }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      ))}
    </g>
  );
};

const Heatmap = ({ seed }: { seed: number }) => {
  const r = seeded(seed);
  const cols = 13;
  const rows = 5;
  const cw = (W - PAD * 2) / cols;
  const ch = (H - PAD * 2) / rows;
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols;
    const wave = Math.pow(Math.sin((col / cols) * Math.PI), 1.6);
    return Math.min(1, Math.max(0.04, wave * (0.45 + r() * 0.8)));
  });
  return (
    <g>
      {cells.map((v, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        return (
          <motion.rect
            key={i}
            x={PAD + col * cw + 1}
            y={PAD + row * ch + 1}
            width={cw - 2}
            height={ch - 2}
            fill={copper}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.08 + v * 0.85 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (col + row) * 0.02, ease }}
          />
        );
      })}
    </g>
  );
};

const Histogram = ({ seed }: { seed: number }) => {
  const r = seeded(seed);
  const n = 15;
  const bw = (W - PAD * 2) / n;
  const vals = Array.from({ length: n }, (_, i) => {
    const bell = Math.exp(-Math.pow((i - n * 0.38) / (n * 0.24), 2));
    return Math.min(1, Math.max(0.05, bell * (0.8 + r() * 0.3)));
  });
  return (
    <g>
      <Grid />
      {vals.map((v, i) => {
        const h = (H - PAD * 2 - 4) * v;
        return (
          <motion.rect
            key={i}
            x={PAD + i * bw + 1.5}
            y={H - PAD - h}
            width={bw - 3}
            height={h}
            fill="var(--surface-2)"
            stroke={hair}
            strokeWidth="1"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.04, ease }}
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
          />
        );
      })}
      <motion.path
        d={smoothPath(vals)}
        fill="none"
        stroke={copper}
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease, delay: 0.35 }}
      />
    </g>
  );
};

const Multiples = ({ seed }: { seed: number }) => {
  const r = seeded(seed);
  const cols = 3;
  const rows = 2;
  const cw = (W - PAD * 2) / cols;
  const ch = (H - PAD * 2) / rows;
  return (
    <g>
      {Array.from({ length: cols * rows }, (_, k) => {
        const col = k % cols;
        const row = Math.floor(k / cols);
        const x0 = PAD + col * cw + 4;
        const y0 = PAD + row * ch + 6;
        const w = cw - 10;
        const h = ch - 16;
        const series = Array.from({ length: 16 }, (_, i) =>
          Math.min(1, Math.max(0.1, 0.4 + Math.sin(i * 0.6 + k) * 0.28 + (r() - 0.5) * 0.3)),
        );
        const pts = series
          .map((v, i) => `${x0 + (w * i) / (series.length - 1)},${y0 + h - v * h}`)
          .join(" ");
        return (
          <g key={k}>
            <rect x={x0} y={y0 - 4} width={w} height={h + 8} fill="var(--surface-2)" opacity="0.45" />
            <motion.polyline
              points={pts}
              fill="none"
              stroke={k % 2 === 0 ? copper : teal}
              strokeWidth="1.3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: k * 0.09, ease }}
            />
          </g>
        );
      })}
    </g>
  );
};

const Gauge = ({ segments }: { segments: number[] }) => {
  const total = segments.reduce((a, b) => a + b, 0);
  const cx = W / 2;
  const cy = H / 2;
  const rad = Math.min(W, H) / 2 - 16;
  const colors = [copper, glow, teal, "var(--border-strong)"];
  let acc = 0;
  return (
    <g>
      <circle cx={cx} cy={cy} r={rad} fill="none" stroke={hair} strokeWidth="10" />
      {segments.map((s, i) => {
        const frac = s / total;
        const startDeg = (acc / total) * 360 - 90;
        acc += s;
        return (
          <g key={i} transform={`rotate(${startDeg} ${cx} ${cy})`}>
            <motion.circle
              cx={cx}
              cy={cy}
              r={rad}
              fill="none"
              stroke={colors[i % colors.length]}
              strokeWidth="10"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: frac * 0.97 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.12 }}
            />
          </g>
        );
      })}
    </g>
  );
};

/* ── plate ──────────────────────────────────────────────────── */

const ProjectFigure = ({ config }: { config: FigureConfig }) => {
  const reduce = useReducedMotion();
  const seed = config.fig.replace(/\D/g, "").charCodeAt(0) * 97 + config.kind.length * 31;

  const body = () => {
    switch (config.kind) {
      case "stream":
        return <Stream seed={seed} id={`fig-${config.fig}`} />;
      case "bars":
        return <Bars seed={seed} highlight={3} />;
      case "hbars":
        return <HBars seed={seed} />;
      case "scatter":
        return <Scatter seed={seed} />;
      case "heatmap":
        return <Heatmap seed={seed} />;
      case "histogram":
        return <Histogram seed={seed} />;
      case "multiples":
        return <Multiples seed={seed} />;
      case "gauge":
        return <Gauge segments={[38, 27, 21, 14]} />;
      case "cluster":
        return <Cluster reduce={Boolean(reduce)} />;
    }
  };

  return (
    <figure className="figure-plate group/figure">
      <div className="flex items-baseline justify-between gap-3 rule-b pb-2">
        <span className="label label-accent">{config.fig}</span>
        {config.meta && <span className="label">{config.meta}</span>}
      </div>

      <div className="figure-canvas">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto block"
          role="img"
          aria-label={`${config.caption} — data figure`}
        >
          {body()}
        </svg>
        {!reduce && <span className="figure-sweep" aria-hidden="true" />}
      </div>

      <figcaption className="mt-2 flex items-baseline justify-between gap-3">
        <span className="text-[11px] leading-snug text-muted-foreground">{config.caption}</span>
        {config.value && (
          <span className="font-serif text-lg leading-none text-signal shrink-0">
            {config.value}
            {config.unit && <span className="label ml-1">{config.unit}</span>}
          </span>
        )}
      </figcaption>
    </figure>
  );
};

export const projectFigures: Record<string, FigureConfig> = {
  "01": {
    kind: "cluster",
    fig: "Fig. 01",
    caption: "Six laptop nodes connected through an on-premises cluster",
    meta: "Local LAN",
    value: "6",
    unit: "nodes",
  },
  "02": {
    kind: "stream",
    fig: "Fig. 02",
    caption: "Ingestion throughput across the Kafka → Spark stream",
    meta: "20 GB",
    value: "20",
    unit: "GB",
  },
  "03": {
    kind: "gauge",
    fig: "Fig. 03",
    caption: "Prescription interaction severity mix across the graph",
    meta: "Neo4j",
    value: "3,656",
    unit: "nodes",
  },
  "04": {
    kind: "bars",
    fig: "Fig. 04",
    caption: "Median price per m² by district — 39,713 listings",
    meta: "39,713 rows",
    value: "39.7",
    unit: "K",
  },
  "05": {
    kind: "heatmap",
    fig: "Fig. 05",
    caption: "Weekly case intensity by country — 13 chart types",
    meta: "395K rows",
    value: "395",
    unit: "K",
  },
  "06": {
    kind: "histogram",
    fig: "Fig. 06",
    caption: "Listing price distribution — 27 governorates",
    meta: "15,850 listings",
    value: "15.8",
    unit: "K",
  },
  "07": {
    kind: "scatter",
    fig: "Fig. 07",
    caption: "Tenure against churn probability — driver ranking",
    meta: "EDA",
    value: "0",
    unit: "nulls",
  },
  "08": {
    kind: "multiples",
    fig: "Fig. 08",
    caption: "Operational KPI trends — DAX measures per page",
    meta: "Power BI",
    value: "6",
    unit: "pages",
  },
  "09": {
    kind: "hbars",
    fig: "Fig. 09",
    caption: "Feature importance — regression model ranking",
    meta: "ML",
    value: "R²",
    unit: "tuned",
  },
};

export default ProjectFigure;
