import { motion } from "framer-motion";

interface DataFlowDividerProps {
  label?: string;
}

const DataFlowDivider = ({ label }: DataFlowDividerProps) => {
  return (
    <div className="relative py-8 flex items-center justify-center overflow-hidden">
      {/* Left pipeline line */}
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-border" />
        <div className="absolute inset-0 data-flow-line h-px" />
      </div>

      {/* Center node */}
      <motion.div
        className="relative mx-4 flex items-center gap-3"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, type: "spring" }}
      >
        {/* Input connector dot */}
        <div className="w-2 h-2 rounded-full bg-primary/50 shadow-[0_0_8px_hsl(190_95%_55%/0.4)]" />

        {/* Pipeline stage box */}
        <div className="px-4 py-1.5 rounded-md border border-primary/30 bg-primary/5 backdrop-blur-sm">
          <span className="text-xs font-mono text-primary/80 tracking-wider uppercase">
            {label || "→ pipeline →"}
          </span>
        </div>

        {/* Output connector dot */}
        <div className="w-2 h-2 rounded-full bg-primary/50 shadow-[0_0_8px_hsl(190_95%_55%/0.4)]" />
      </motion.div>

      {/* Right pipeline line */}
      <div className="flex-1 h-px relative">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-border to-border" />
        <div className="absolute inset-0 data-flow-line h-px" />
      </div>
    </div>
  );
};

export default DataFlowDivider;
