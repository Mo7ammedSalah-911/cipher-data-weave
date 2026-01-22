import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section header */}
        <span className="text-primary font-mono text-sm">05. Contact</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Get In Touch</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
          my inbox is always open!
        </p>
        
        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <a 
            href="mailto:mohammedsalahemam01@gmail.com"
            className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group flex items-center gap-4"
          >
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Mail className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">mohammedsalahemam01@gmail.com</p>
            </div>
          </a>
          
          <a 
            href="tel:+201154274602"
            className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group flex items-center gap-4"
          >
            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Phone className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">+20 115 427 4602</p>
            </div>
          </a>
        </div>
        
        {/* CTA Button */}
        <a 
          href="mailto:mohammedsalahemam01@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/25"
        >
          <Send className="w-5 h-5" />
          Say Hello
        </a>
        
        {/* Social links */}
        <div className="flex items-center justify-center gap-6 mt-12 pt-12 border-t border-border">
          <a 
            href="https://www.linkedin.com/in/mohammed-01-salah"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a 
            href="https://github.com/MohammedAhmed-01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5" />
            <span>Giza, Egypt</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
