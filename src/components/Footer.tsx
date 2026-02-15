const Footer = () => {
  return (
    <footer className="relative py-8 px-6 border-t border-border">
      {/* Subtle data flow line at top */}
      <div className="absolute top-0 left-0 right-0 h-px data-flow-line" />
      
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-muted-foreground font-mono">
          <span className="text-primary/40">{'/* '}</span>
          Designed & Built by <span className="text-primary">Mohammed Salah</span>
          <span className="text-primary/40">{' */'}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-2 font-mono">
          © {new Date().getFullYear()} — All pipelines running ✓
        </p>
      </div>
    </footer>
  );
};

export default Footer;
