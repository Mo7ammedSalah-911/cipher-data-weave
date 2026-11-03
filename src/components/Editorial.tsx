import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease }}
    className={className}
  >
    {children}
  </motion.div>
);

interface SectionHeadingProps {
  num: string;
  label: string;
  title: ReactNode;
  note?: string;
  align?: "left" | "split";
}

/* ── decode-in text: mono glyphs resolve left→right when scrolled into view ── */
const GLYPH_POOL = "10<>/\\_—·#XZKQ";

const Decode = ({ text, className = "" }: { text: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [out, setOut] = useState(reduce ? text : "");

  useEffect(() => {
    if (reduce || !inView) return;
    const total = 24;
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * text.length);
      if (revealed >= text.length) {
        setOut(text);
        window.clearInterval(id);
        return;
      }
      setOut(
        text
          .split("")
          .map((ch, i) =>
            i < revealed || ch === " "
              ? ch
              : GLYPH_POOL[Math.floor(Math.random() * GLYPH_POOL.length)]
          )
          .join("")
      );
    }, 30);
    return () => window.clearInterval(id);
  }, [inView, reduce, text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {out || "\u00A0"}
    </span>
  );
};

/**
 * Editorial section masthead: index number + label on a rule,
 * serif display title beneath. Used across all sections for rhythm.
 */
const animatedWords = (content: ReactNode): ReactNode =>
  Children.map(content, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((word, index) =>
        /^\s+$/.test(word) ? word : (
          <span key={index} className="inline-block overflow-hidden align-bottom pb-[0.15em] -mb-[0.15em]">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "110%", opacity: 0, rotate: 3 },
                visible: { y: 0, opacity: 1, rotate: 0 },
              }}
              transition={{ duration: 0.85, ease }}
            >
              {word}
            </motion.span>
          </span>
        )
      );
    }
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return cloneElement(child, {}, animatedWords(child.props.children));
    }
    return child;
  });

export const SectionHeading = ({ num, label, title, note }: SectionHeadingProps) => {
  const reduceMotion = useReducedMotion();
  return (
  <div className="section-heading mb-12 lg:mb-16">
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
        <span className="label">
          <span className="label-accent">{num}</span>
          <span className="mx-2 opacity-40">/</span>
          <Decode text={label} />
        </span>
        {note && (
          <span className="label hidden sm:inline">
            <Decode text={note} />
          </span>
        )}
      </div>
    </Reveal>
    <div>
      <div className="relative">
        <span className="section-heading-echo" aria-hidden="true">{num}</span>
        <motion.h2
          className="display-xl relative mt-6 text-[clamp(2.25rem,6vw,4.75rem)] max-w-[16ch]"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ visible: { transition: { staggerChildren: 0.13, delayChildren: 0.08 } } }}
        >
          {reduceMotion ? title : animatedWords(title)}
        </motion.h2>
        <motion.div
          className="rule-signal mt-6 max-w-[10rem] origin-left"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.35, ease }}
        />
      </div>
    </div>
  </div>
  );
};

export const Section = ({
  id,
  children,
  className = "",
  noRule = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  noRule?: boolean;
}) => (
  <section id={id} className={`portfolio-section relative ${noRule ? "" : "rule-t"} py-20 lg:py-32 ${className}`}>
    <div className="section-scan" aria-hidden="true" />
    <div className="shell">{children}</div>
  </section>
);
