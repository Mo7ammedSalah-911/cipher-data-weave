import type { ReactNode } from "react";
import { motion } from "framer-motion";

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

/**
 * Editorial section masthead: index number + label on a rule,
 * serif display title beneath. Used across all sections for rhythm.
 */
export const SectionHeading = ({ num, label, title, note }: SectionHeadingProps) => (
  <div className="section-heading mb-12 lg:mb-16">
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
        <span className="label">
          <span className="label-accent">{num}</span>
          <span className="mx-2 opacity-40">/</span>
          {label}
        </span>
        {note && <span className="label hidden sm:inline">{note}</span>}
      </div>
    </Reveal>
    <Reveal delay={0.08}>
      <div className="relative">
        <span className="section-heading-echo" aria-hidden="true">{num}</span>
        <h2 className="display-xl relative mt-6 text-[clamp(2.25rem,6vw,4.75rem)] max-w-[16ch]">{title}</h2>
        <div className="rule-signal mt-6 max-w-[10rem]" />
      </div>
    </Reveal>
  </div>
);

export const Section = ({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) => (
  <section id={id} className={`portfolio-section relative rule-t py-20 lg:py-32 ${className}`}>
    <div className="section-scan" aria-hidden="true" />
    <div className="shell">{children}</div>
  </section>
);
