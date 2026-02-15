import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, HardDrive, Wifi, Zap, TrendingUp } from "lucide-react";

// Simulate a fluctuating metric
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

const MiniGraph = ({ color, height = 24 }: { color: string; height?: number }) => {
  const [bars, setBars] = useState<number[]>(Array.from({ length: 12 }, () => Math.random()));
  
  useEffect(() => {
    const id = setInterval(() => {
      setBars(prev => [...prev.slice(1), Math.random()]);
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-end gap-[2px]" style={{ height }}>
      {bars.map((v, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full"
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
    {
      icon: Cpu,
      label: "CPU Load",
      value: `${cpu.toFixed(1)}%`,
      color: "hsl(190 95% 55%)",
      barColor: "hsl(190 95% 55% / 0.6)",
    },
    {
      icon: TrendingUp,
      label: "Throughput",
      value: `${throughput.toFixed(1)} GB/s`,
      color: "hsl(270 80% 65%)",
      barColor: "hsl(270 80% 65% / 0.6)",
    },
    {
      icon: Activity,
      label: "Latency",
      value: `${latency.toFixed(0)} ms`,
      color: "hsl(220 90% 60%)",
      barColor: "hsl(220 90% 60% / 0.6)",
    },
    {
      icon: Wifi,
      label: "Uptime",
      value: `${uptime}%`,
      color: "hsl(160 70% 50%)",
      barColor: "hsl(160 70% 50% / 0.6)",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed top-24 right-4 z-40 hidden xl:flex flex-col gap-3"
    >
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.7 + i * 0.15 }}
          className="glass-card px-3 py-2 flex items-center gap-3 min-w-[180px]"
          style={{ borderColor: `${m.color}22` }}
        >
          <m.icon className="w-3.5 h-3.5 shrink-0" style={{ color: m.color }} />
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider">{m.label}</p>
            <motion.p
              key={m.value}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              className="text-xs font-mono font-medium"
              style={{ color: m.color }}
            >
              {m.value}
            </motion.p>
          </div>
          <MiniGraph color={m.barColor} height={20} />
        </motion.div>
      ))}

      {/* Pipeline status */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.3 }}
        className="glass-card px-3 py-2"
        style={{ borderColor: 'hsl(160 70% 50% / 0.15)' }}
      >
        <div className="flex items-center gap-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: 'hsl(160 70% 50%)' }}
            animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider">All Pipelines Active</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LiveMetrics;
