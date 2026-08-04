import { motion } from "framer-motion";
import { MessageCircle, Linkedin, Github, Mail, Download } from "lucide-react";

const CV_PATH = "/Mohammed_Salah_Data_Engineer.pdf";

const links = [
  { label: "WhatsApp", href: "https://wa.me/qr/U7XBOR7HZDBCO1", icon: MessageCircle },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-01-salah", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/MohammedAhmed-01", icon: Github },
  { label: "Email", href: "mailto:mohammedsalahemam01@gmail.com", icon: Mail },
  { label: "Download CV", href: CV_PATH, icon: Download, download: true },
];

const Footer = () => {
  return (
    <footer className="relative z-[2] rule-t">
      <div className="shell py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl leading-none">Mohammed Salah</p>
          <p className="label mt-2">Data Engineer / Analytics</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") || l.download ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="label link-underline inline-flex items-center gap-2 hover:text-primary transition-colors"
            >
              <l.icon className="w-3.5 h-3.5" />
              {l.label}
            </a>
          ))}
        </div>

        <p className="label flex items-center gap-2">
          © {new Date().getFullYear()}
          <motion.span
            className="inline-block w-1.5 h-1.5 bg-primary"
            animate={{ opacity: [1, 0.15, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
