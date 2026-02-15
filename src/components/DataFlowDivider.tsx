import { motion } from "framer-motion";

interface DataFlowDividerProps {
  label?: string;
}

const DataFlowDivider = ({ label }: DataFlowDividerProps) => {
  return (
    <div className="relative py-6 flex items-center justify-center overflow-hidden">
      {/* Left line */}
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent, hsl(230 20% 15%))" }} />
        <div className="absolute inset-0 data-flow-line h-px" />
      </div>

      {/* Center node */}
      <motion.div
        className="relative mx-4 flex items-center gap-2"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "hsl(190 95% 55%)", boxShadow: "0 0 10px hsl(190 95% 55% / 0.5)" }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <div className="px-4 py-1.5 rounded-lg glass-card" style={{ borderColor: "hsl(190 95% 55% / 0.1)" }}>
          <span className="text-[10px] font-mono text-gradient tracking-[0.2em] uppercase">
            {label || "→ pipeline →"}
          </span>
        </div>

        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "hsl(270 80% 65%)", boxShadow: "0 0 10px hsl(270 80% 65% / 0.5)" }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
      </motion.div>

      {/* Right line */}
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, hsl(230 20% 15%), transparent)" }} />
        <div className="absolute inset-0 data-flow-purple h-px" />
      </div>
    </div>
  );
};

export default DataFlowDivider;
