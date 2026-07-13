import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/* ─── Loading screen ─────────────────────────── */
const LoadingScreen = ({ onDone }: { onDone: () => void }) => {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "reveal">("count");

  useEffect(() => {
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.floor(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setPhase("reveal");
        setTimeout(onDone, 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
      style={{ background: "#06090F" }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* CRT scan lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(0,229,255,0.08) 2px, rgba(0,229,255,0.08) 3px)",
        }}
      />
      {/* Split vault reveal */}
      <AnimatePresence>
        {phase === "reveal" && (
          <>
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2"
              style={{ background: "#06090F" }}
              initial={{ x: 0 }}
              animate={{ x: "-100%" }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="absolute inset-y-0 right-0 w-1/2"
              style={{ background: "#06090F" }}
              initial={{ x: 0 }}
              animate={{ x: "100%" }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            />
          </>
        )}
      </AnimatePresence>

      <div className="relative text-center">
        <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-4" style={{ color: "#00E5FF99" }}>
          Initializing System
        </div>
        <div
          className="font-mono text-7xl md:text-9xl font-light tabular-nums"
          style={{ color: "#00E5FF", textShadow: "0 0 40px rgba(0,229,255,0.4)" }}
        >
          {String(count).padStart(3, "0")}
        </div>
        <div className="mt-6 h-px w-64 mx-auto overflow-hidden" style={{ background: "rgba(0,229,255,0.15)" }}>
          <motion.div
            className="h-full"
            style={{ background: "linear-gradient(90deg, #00E5FF, #7C3AED)" }}
            animate={{ width: `${count}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Custom cursor ─────────────────────────── */
const CustomCursor = () => {
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = e.target as HTMLElement | null;
      const inter = el?.closest?.("a, button, [role='button'], input, textarea, select");
      if (inter) {
        setHover(true);
        const lbl =
          inter.getAttribute("data-cursor") ||
          (inter.tagName === "A" ? "VIEW" : "CLICK");
        setLabel(lbl);
      } else {
        setHover(false);
        setLabel(null);
      }
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  // Hide on touch devices
  const isTouch = typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches;
  if (isTouch) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[300] rounded-full"
        style={{
          x,
          y,
          width: 8,
          height: 8,
          background: "#00E5FF",
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          boxShadow: "0 0 10px rgba(0,229,255,0.8)",
        }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[300] rounded-full border flex items-center justify-center font-mono text-[9px] uppercase tracking-widest"
        animate={{ width: hover ? 56 : 36, height: hover ? 56 : 36 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: hover ? "#00E5FF" : "rgba(0,229,255,0.5)",
          color: "#00E5FF",
          background: hover ? "rgba(0,229,255,0.08)" : "transparent",
          opacity: visible ? 1 : 0,
          mixBlendMode: "difference",
        }}
      >
        {hover && label}
      </motion.div>
    </>
  );
};

/* ─── Scroll progress bar ────────────────────── */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[150] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #00E5FF, #7C3AED)",
        boxShadow: "0 0 12px rgba(0,229,255,0.5)",
      }}
    />
  );
};

/* ─── Mouse spotlight ────────────────────────── */
const Spotlight = () => {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 60, damping: 20 });
  const sy = useSpring(y, { stiffness: 60, damping: 20 });
  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      className="fixed pointer-events-none z-[2]"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(0,229,255,0.08) 0%, rgba(124,58,237,0.04) 40%, transparent 70%)",
        filter: "blur(20px)",
      }}
    />
  );
};

/* ─── Main overlay: gated to premium ─────────── */
const PremiumOverlay = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (theme === "premium") {
      const seen = sessionStorage.getItem("premium-loaded");
      if (seen) setLoading(false);
      setMounted(true);
    } else {
      setMounted(false);
      setLoading(true);
    }
  }, [theme]);

  const handleDone = () => {
    sessionStorage.setItem("premium-loaded", "1");
    setLoading(false);
  };

  if (theme !== "premium") return null;

  return (
    <>
      <AnimatePresence>{mounted && loading && <LoadingScreen onDone={handleDone} />}</AnimatePresence>
      <div className="premium-noise" />
      <div className="premium-grid" />
      <Spotlight />
      <ScrollProgress />
      <CustomCursor />
    </>
  );
};

export default PremiumOverlay;
