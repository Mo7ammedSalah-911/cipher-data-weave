import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative py-10 px-6 border-t border-border/15">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "var(--nav-glow)" }} />

      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-muted-foreground font-mono">
          <span className="text-primary/25">{'/* '}</span>
          Designed & Built by <span className="text-gradient">Mohammed Salah</span>
          <span className="text-accent/25">{' */'}</span>
        </p>
        <p className="text-xs text-muted-foreground/50 mt-2 font-mono">
          © {new Date().getFullYear()} — All pipelines running{" "}
          <motion.span
            className="inline-block"
            animate={{ opacity: [1, 0.2, 1] }}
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
