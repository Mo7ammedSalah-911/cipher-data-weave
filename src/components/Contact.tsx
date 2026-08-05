import { Mail, Phone, Linkedin, Github, MapPin, MessageCircle, ArrowUpRight, Download, QrCode } from "lucide-react";
import { motion } from "framer-motion";
import { Section, SectionHeading, Reveal } from "./Editorial";
import { Magnetic } from "./Interactions";
import whatsappQr from "@/assets/whatsapp-qr.png.asset.json";

const CV_PATH = "/Mohammed_Salah_Data_Engineer.pdf";

const channels = [
  {
    num: "01",
    label: "Email",
    value: "mohammedsalahemam01@gmail.com",
    href: "mailto:mohammedsalahemam01@gmail.com",
    icon: Mail,
  },
  {
    num: "02",
    label: "WhatsApp",
    value: "Message directly",
    href: "https://wa.me/qr/U7XBOR7HZDBCO1",
    icon: MessageCircle,
    external: true,
  },
  {
    num: "03",
    label: "WhatsApp QR",
    value: "Scan to start a chat",
    href: "https://wa.me/qr/U7XBOR7HZDBCO1",
    icon: QrCode,
    external: true,
    qr: true,
  },
  {
    num: "04",
    label: "Phone",
    value: "+20 115 427 4602",
    href: "tel:+201154274602",
    icon: Phone,
  },
  {
    num: "05",
    label: "LinkedIn",
    value: "mohammed-01-salah",
    href: "https://www.linkedin.com/in/mohammed-01-salah",
    icon: Linkedin,
    external: true,
  },
  {
    num: "06",
    label: "GitHub",
    value: "MohammedAhmed-01",
    href: "https://github.com/MohammedAhmed-01",
    icon: Github,
    external: true,
  },
  {
    num: "07",
    label: "Location",
    value: "Giza, Egypt",
    href: undefined,
    icon: MapPin,
  },
  {
    num: "08",
    label: "Resume",
    value: "Download CV",
    href: CV_PATH,
    icon: Download,
    external: true,
  },
];

const Contact = () => {
  return (
    <Section id="contact">
      <SectionHeading
        num="07"
        label="Contact"
        note="Open to opportunities"
        title={
          <>
            Let's build the <span className="italic-accent">pipeline</span>
          </>
        }
      />

      <Reveal>
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground mb-12">
          Looking for a Data Engineer or Analyst to design pipelines, model warehouses, or ship
          decision-ready dashboards? Reach out through any channel below.
        </p>
      </Reveal>

      <div className="matrix grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {channels.map((c, i) => {
          const Inner = (
            <>
              <div className="flex items-baseline justify-between gap-4">
                <span className="index-num">{c.num}</span>
                <span className="label">{c.label}</span>
              </div>
              <div className="mt-8 flex items-end justify-between gap-3 min-w-0">
                <span className="min-w-0 flex-1 font-serif text-lg sm:text-xl leading-snug break-all [overflow-wrap:anywhere] transition-colors group-hover:text-primary">
                  {c.value}
                </span>
                <c.icon className="w-4 h-4 shrink-0 mb-1 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:-translate-y-0.5" />
              </div>
              {c.qr && (
                <div className="mt-4 flex justify-center">
                  <img
                    src={whatsappQr.url}
                    alt="WhatsApp QR code — scan to start a chat with Mohammed Salah"
                    loading="lazy"
                    className="w-full max-w-[10rem] h-auto object-contain rounded"
                  />
                </div>
              )}
              <span className="rule-draw mt-4 block" />
            </>
          );

          return (
            <motion.div
              key={c.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              {c.href ? (
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="group block p-6 lg:p-8 h-full transition-colors hover:bg-surface lift"
                >
                  {Inner}
                </a>
              ) : (
                <div className="group block p-6 lg:p-8 h-full lift">{Inner}</div>
              )}
            </motion.div>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 flex flex-wrap gap-3">
          <Magnetic strength={0.15}>
            <a href="mailto:mohammedsalahemam01@gmail.com" className="btn-solid sheen">
              Start a conversation
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Magnetic>
          <Magnetic strength={0.15}>
            <a
              href="https://wa.me/qr/U7XBOR7HZDBCO1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              WhatsApp
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </Section>
  );
};

export default Contact;
