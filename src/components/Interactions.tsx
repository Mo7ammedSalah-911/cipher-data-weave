import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Fixed hairline that tracks page scroll. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return <motion.div className="scroll-progress w-full" style={{ scaleX }} aria-hidden="true" />;
};

/** Subtle magnetic pull toward the cursor — premium, restrained. */
export const Magnetic = ({
  children,
  strength = 0.25,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * strength;
        const y = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }}
      onMouseLeave={() => {
        const el = ref.current;
        if (el) el.style.transform = "translate3d(0,0,0)";
      }}
      style={{ transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1)" }}
    >
      {children}
    </motion.span>
  );
};
