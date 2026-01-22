import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-muted-foreground">Open to opportunities</span>
        </div>
        
        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-slide-up">
          Mohammed <span className="text-gradient glow-text">Salah</span>
        </h1>
        
        {/* Title */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-6 font-mono animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-primary">&lt;</span>
          Data Engineer
          <span className="text-primary"> /&gt;</span>
        </p>
        
        {/* Location */}
        <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <MapPin className="w-4 h-4 text-primary" />
          <span>Giza, Egypt</span>
        </div>
        
        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <a 
            href="mailto:mohammedsalahemam01@gmail.com" 
            className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a 
            href="tel:+201154274602" 
            className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            aria-label="Phone"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a 
            href="https://www.linkedin.com/in/mohammed-01-salah" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a 
            href="https://github.com/MohammedAhmed-01" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
        
        {/* CTA */}
        <a 
          href="#about" 
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25 animate-slide-up"
          style={{ animationDelay: '0.4s' }}
        >
          Explore My Work
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-fade-in" style={{ animationDelay: '1s' }}>
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
