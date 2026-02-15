import { motion } from "framer-motion";

const DataFlowDivider = ({ label }: { label?: string }) => {
  return (
    <div className="relative py-6 flex items-center justify-center overflow-hidden">
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--border)))" }} />
        <div className="absolute inset-0 data-flow-line h-px" />
      </div>

      <motion.div
        className="relative mx-4 flex items-center gap-2"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "hsl(var(--cyan))", boxShadow: "0 0 10px hsl(var(--cyan) / 0.5)" }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <div className="px-4 py-1.5 rounded-lg glass-card" style={{ borderColor: "hsl(var(--cyan) / 0.1)" }}>
          <span className="text-[10px] font-mono text-gradient tracking-[0.2em] uppercase">
            {label || "→ pipeline →"}
          </span>
        </div>

        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "hsl(var(--purple))", boxShadow: "0 0 10px hsl(var(--purple) / 0.5)" }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
      </motion.div>

      <div className="flex-1 h-px relative">
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, hsl(var(--border)), transparent)" }} />
        <div className="absolute inset-0 data-flow-purple h-px" />
      </div>
    </div>
  );
};

export default DataFlowDivider;
