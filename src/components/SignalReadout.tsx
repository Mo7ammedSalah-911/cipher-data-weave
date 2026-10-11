import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/* two stacked copies of 0-9 so every digit can roll one full turn into place */
const ROLL = "01234567890123456789".split("");

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay, ease },
});

/**
 * Split-flap odometer. Each digit column starts one full turn above its target
 * and rolls down into place — static (already settled) when motion is reduced.
 */
const Odometer = ({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(!!reduce);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          setRolled(true);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <span ref={ref} className={`odo ${className}`} aria-hidden="true">
      {text.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span className="odo-slot" key={i}>
            <span
              className="odo-col"
              style={{
                transform: `translateY(-${(rolled ? Number(ch) : Number(ch) + 10) * 5}%)`,
                transitionDelay: `${delay + i * 80}ms`,
              }}
            >
              {ROLL.map((d, j) => (
                <span className="odo-cell" key={j}>
                  {d}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span className="odo-static" key={i}>
            {ch}
          </span>
        ),
      )}
    </span>
  );
};

/** Hairline with a copper pulse travelling along it — reads as a live instrument. */
const Wire = ({ delay = 0, className = "" }: { delay?: number; className?: string }) => (
  <span
    className={`readout-wire block ${className}`}
    style={{ "--d": `${delay}s` } as CSSProperties}
    aria-hidden="true"
  />
);

const lead = {
  id: "01",
  value: "20",
  unit: "GB",
  label: "Moved end to end",
  sub: "Kafka → Spark → MinIO → Power BI",
};

const readouts = [
  {
    id: "02",
    value: "6,600",
    unit: "+",
    label: "Ticker universe",
    sub: "6,000+ market data files",
  },
  {
    id: "03",
    value: "395",
    unit: "K",
    label: "Rows in one analysis",
    sub: "80+ columns · 13 chart types",
  },
  {
    id: "04",
    value: "15.8",
    unit: "K",
    label: "Listings modelled",
    sub: "27 governorates · 45+ brands",
  },
];

const telemetry = [
  "KAFKA · 3-BROKER KRAFT CLUSTER",
  "SPARK STRUCTURED STREAMING",
  "MINIO · PARQUET DATA LAKE",
  "SPARKSQL → POSTGRESQL → POWER BI",
  "AIRFLOW ORCHESTRATION · DOCKER",
  "395,312 ROWS · 80+ COLUMNS",
  "13 CHART TYPES",
  "39,713 LISTINGS · 27 GOVERNORATES",
];

const SignalReadout = () => {
  return (
    <motion.div {...reveal(0.05)} className="mt-14 lg:mt-20">
      <div className="flex items-baseline justify-between gap-3 pb-3 rule-b">
        <span className="label">Signal readout</span>
        <span className="label flex items-center gap-2">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inset-0 bg-primary animate-pulse-ring" />
            <span className="relative w-1.5 h-1.5 bg-primary" />
          </span>
          04 instruments live
        </span>
      </div>

      <div className="matrix grid lg:grid-cols-12">
        {/* lead instrument — the figure everything else is measured against */}
        <motion.div
          {...reveal(0.1)}
          className="lg:col-span-5 lg:row-span-3 p-5 lg:p-7 group/lead"
        >
          <div className="flex items-baseline justify-between">
            <span className="index-num">{lead.id}</span>
            <span className="label">Primary figure</span>
          </div>

          <div className="mt-5 flex items-end gap-2.5">
            <span className="sr-only">{lead.value} {lead.unit} — {lead.label}</span>
            <Odometer
              text={lead.value}
              delay={220}
              className="font-serif leading-none text-[clamp(3.4rem,7.5vw,5.75rem)]"
            />
            <span className="font-serif leading-none text-muted-foreground text-[clamp(1.4rem,2.4vw,2rem)] pb-1">
              {lead.unit}
            </span>
          </div>

          <div className="mt-4 label transition-colors group-hover/lead:text-foreground">
            {lead.label}
          </div>
          <div className="mt-1 text-[11.5px] leading-snug text-muted-foreground">{lead.sub}</div>

          <div className="readout-ruler mt-7" aria-hidden="true" />
          <Wire className="mt-2" />
        </motion.div>

        {/* secondary instruments — stacked readouts on the right rail */}
        {readouts.map((r, i) => (
          <motion.div
            {...reveal(0.18 + i * 0.08)}
            key={r.id}
            className="lg:col-span-7 p-5 lg:px-7 lg:py-5 group"
          >
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <div className="flex items-end gap-3">
                <span className="index-num mb-1">{r.id}</span>
                <span className="sr-only">
                  {r.value}
                  {r.unit} — {r.label}
                </span>
                <Odometer
                  text={r.value}
                  delay={340 + i * 130}
                  className="font-serif leading-none text-[clamp(1.8rem,3.2vw,2.7rem)]"
                />
                <span className="font-serif leading-none text-muted-foreground text-[clamp(1rem,1.7vw,1.4rem)] pb-1">
                  {r.unit}
                </span>
              </div>
              <span className="row-leader hidden sm:block" aria-hidden="true" />
              <div className="text-left sm:text-right">
                <div className="label transition-colors group-hover:text-foreground">{r.label}</div>
                <div className="mt-1 text-[11.5px] leading-snug text-muted-foreground">{r.sub}</div>
              </div>
            </div>
            <Wire className="mt-4" delay={i * 0.9} />
          </motion.div>
        ))}
      </div>

      {/* telemetry ticker — the stack itself, running */}
      <div className="readout-ticker py-3.5">
        <div className="ticker-run">

          {[0, 1].map((copy) => (
            <div className="ticker-copy" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
              {telemetry.map((t) => (
                <span className="ticker-tag label" key={t}>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SignalReadout;
