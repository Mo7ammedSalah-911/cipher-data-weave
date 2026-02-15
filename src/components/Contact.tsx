import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute inset-0 circuit-pattern opacity-20" />
      
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">05. Contact</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-2">Establish Connection</h2>
          <p className="text-muted-foreground text-sm font-mono mb-4">// network.connect()</p>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
            my inbox is always open!
          </p>
        </motion.div>
        
        {/* Contact cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-4 mb-12"
        >
          <motion.a 
            href="mailto:mohammedsalahemam01@gmail.com"
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="schema-card p-6 hover:border-primary/50 transition-all duration-300 group flex items-center gap-4"
          >
            <motion.div 
              className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              whileHover={{ rotate: 15 }}
            >
              <Mail className="w-6 h-6" />
            </motion.div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground font-mono">// smtp</p>
              <p className="font-medium">mohammedsalahemam01@gmail.com</p>
            </div>
          </motion.a>
          
          <motion.a 
            href="tel:+201154274602"
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="schema-card p-6 hover:border-primary/50 transition-all duration-300 group flex items-center gap-4"
          >
            <motion.div 
              className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              whileHover={{ rotate: 15 }}
            >
              <Phone className="w-6 h-6" />
            </motion.div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground font-mono">// direct</p>
              <p className="font-medium">+20 115 427 4602</p>
            </div>
          </motion.a>
        </motion.div>
        
        {/* CTA Button */}
        <motion.a 
          href="mailto:mohammedsalahemam01@gmail.com"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold transition-all duration-300 shadow-lg shadow-primary/25"
        >
          <Send className="w-5 h-5" />
          Initialize Connection
        </motion.a>
        
        {/* Social links */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-6 mt-12 pt-12 border-t border-border"
        >
          <motion.a 
            href="https://www.linkedin.com/in/mohammed-01-salah"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.2, y: -3 }}
            whileTap={{ scale: 0.9 }}
          >
            <Linkedin className="w-6 h-6" />
          </motion.a>
          <motion.a 
            href="https://github.com/MohammedAhmed-01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
            whileHover={{ scale: 1.2, y: -3 }}
            whileTap={{ scale: 0.9 }}
          >
            <Github className="w-6 h-6" />
          </motion.a>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5" />
            <span>Giza, Egypt</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
