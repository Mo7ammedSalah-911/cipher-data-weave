import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative py-10 px-6 border-t border-border/20">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, hsl(190 95% 55% / 0.15), hsl(270 80% 65% / 0.1), transparent)' }} />

      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-muted-foreground font-mono">
          <span style={{ color: 'hsl(190 95% 55% / 0.3)' }}>{'/* '}</span>
          Designed & Built by <span className="text-gradient">Mohammed Salah</span>
          <span style={{ color: 'hsl(270 80% 65% / 0.3)' }}>{' */'}</span>
        </p>
        <p className="text-xs text-muted-foreground/60 mt-2 font-mono">
          © {new Date().getFullYear()} — All pipelines running{" "}
          <motion.span
            className="inline-block"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✓
          </motion.span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
