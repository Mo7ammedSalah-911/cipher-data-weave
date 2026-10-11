import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * "By the numbers" — a plain, general stats strip.
 * Four figures with count-up animation and one-line captions.
 */

const stats = [
  {
    value: 20,
    suffix: " GB",
    label: "Data processed",
    caption: "US stocks platform — Kafka, Spark, MinIO",
  },
  {
    value: 6600,
    suffix: "+",
    label: "Tickers analysed",
    caption: "Streaming + batch market data",
  },
  {
    value: 395,
    suffix: "K",
    label: "Rows in one study",
    caption: "COVID-19 analysis — 80+ columns",
  },
  {
    value: 15.8,
    suffix: "K",
    decimals: 1,
    label: "Listings modelled",
    caption: "Egypt real estate — 27 governorates",
  },
];

const CountUp = ({
  value,
  decimals = 0,
  suffix,
}: {
  value: number;
  decimals?: number;
  suffix: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  const formatted = display.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className="font-serif leading-none text-primary text-[clamp(2.4rem,4.5vw,3.6rem)]">
      {formatted}
      <span className="text-muted-foreground text-[0.55em]">{suffix}</span>
    </span>
  );
};

const SignalReadout = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease }}
      className="mt-14 lg:mt-20"
    >
      <div className="flex items-baseline justify-between gap-3 pb-3 rule-b">
        <span className="label">By the numbers</span>
        <span className="label">Across 08 projects</span>
      </div>

      <div className="matrix grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease }}
            className="group p-5 lg:p-7 transition-colors hover:bg-surface"
          >
            <CountUp value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
            <div className="mt-4 text-sm font-medium leading-none transition-colors group-hover:text-primary">
              {s.label}
            </div>
            <div className="label mt-2">{s.caption}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SignalReadout;
