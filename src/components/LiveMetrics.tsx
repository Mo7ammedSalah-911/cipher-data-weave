import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, Wifi, TrendingUp } from "lucide-react";

const useMetric = (min: number, max: number, interval = 2000) => {
  const [value, setValue] = useState(min + Math.random() * (max - min));
  useEffect(() => {
    const id = setInterval(() => {
      setValue(min + Math.random() * (max - min));
    }, interval);
    return () => clearInterval(id);
  }, [min, max, interval]);
  return value;
};

const MiniGraph = ({ color, height = 20 }: { color: string; height?: number }) => {
  const [bars, setBars] = useState<number[]>(Array.from({ length: 10 }, () => Math.random()));

  useEffect(() => {
    const id = setInterval(() => {
      setBars((prev) => [...prev.slice(1), Math.random()]);
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-end gap-px" style={{ height }}>
      {bars.map((v, i) => (
        <motion.div
          key={i}
          className="w-[2px] rounded-full"
          style={{ background: color }}
          animate={{ height: `${v * 100}%`, opacity: 0.4 + v * 0.6 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};

const LiveMetrics = () => {
  const cpu = useMetric(35, 78, 2500);
  const throughput = useMetric(1.2, 4.8, 3000);
  const latency = useMetric(12, 45, 2800);
  const uptime = 99.97;

  const metrics = [
    { icon: Cpu, label: "CPU", value: `${cpu.toFixed(1)}%`, accent: "cyan" },
    { icon: TrendingUp, label: "Throughput", value: `${throughput.toFixed(1)} GB/s`, accent: "purple" },
    { icon: Activity, label: "Latency", value: `${latency.toFixed(0)} ms`, accent: "blue" },
    { icon: Wifi, label: "Uptime", value: `${uptime}%`, accent: "green" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed top-20 right-3 z-40 hidden 2xl:flex flex-col gap-2"
    >
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.7 + i * 0.15 }}
          className="glass-card px-2.5 py-1.5 flex items-center gap-2 w-[160px]"
          style={{ borderColor: `hsl(var(--${m.accent}) / 0.2)` }}
        >
          <m.icon className="w-3 h-3 shrink-0" style={{ color: `hsl(var(--${m.accent}))` }} />
          <div className="flex-1 min-w-0">
            <p className="text-[8px] font-mono text-muted-foreground uppercase tracking-wider leading-none">{m.label}</p>
            <p className="text-[11px] font-mono font-medium leading-tight" style={{ color: `hsl(var(--${m.accent}))` }}>{m.value}</p>
          </div>
          <MiniGraph color={`hsl(var(--${m.accent}) / 0.6)`} height={16} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.3 }}
        className="glass-card px-2.5 py-1.5"
        style={{ borderColor: "hsl(var(--green) / 0.15)" }}
      >
        <div className="flex items-center gap-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "hsl(var(--green))" }}
            animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-[8px] font-mono text-muted-foreground uppercase tracking-wider">Pipelines Active</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LiveMetrics;
