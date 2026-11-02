import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const DataAtmosphere = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -180]);
  const traceY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 280]);

  return (
    <div className="data-atmosphere" aria-hidden="true">
      <div className="data-aurora data-aurora-a" />
      <div className="data-aurora data-aurora-b" />
      <motion.div className="data-grid" style={{ y: gridY }} />
      <motion.div className="data-trace data-trace-a" style={{ y: traceY }} />
      <motion.div className="data-trace data-trace-b" style={{ y: traceY }} />
      <div className="data-node node-a" />
      <div className="data-node node-b" />
      <div className="data-node node-c" />
      <div className="data-node node-d" />
    </div>
  );
};

export default DataAtmosphere;
