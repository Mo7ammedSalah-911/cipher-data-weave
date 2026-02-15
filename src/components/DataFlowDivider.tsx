import { motion } from "framer-motion";

interface DataFlowDividerProps {
  label?: string;
}

const DataFlowDivider = ({ label }: DataFlowDividerProps) => {
  return (
    <div className="relative py-10 flex items-center justify-center overflow-hidden">
      {/* Left line */}
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent, hsl(230 20% 15%))' }} />
        <div className="absolute inset-0 data-flow-line h-px" />
      </div>

      {/* Center node */}
      <motion.div
        className="relative mx-6 flex items-center gap-3"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
      >
        {/* Input dot */}
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(190 95% 55%)', boxShadow: '0 0 10px hsl(190 95% 55% / 0.5)' }} />

        {/* Label */}
        <div className="px-5 py-2 rounded-lg glass-card border-primary/10">
          <span className="text-[10px] font-mono text-gradient tracking-[0.2em] uppercase">
            {label || "→ pipeline →"}
          </span>
        </div>

        {/* Output dot */}
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(270 80% 65%)', boxShadow: '0 0 10px hsl(270 80% 65% / 0.5)' }} />
      </motion.div>

      {/* Right line */}
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, hsl(230 20% 15%), transparent)' }} />
        <div className="absolute inset-0 data-flow-purple h-px" />
      </div>
    </div>
  );
};

export default DataFlowDivider;
