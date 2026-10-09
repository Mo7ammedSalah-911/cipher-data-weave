import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeading, Reveal } from "./Editorial";

const capabilities = [
  { num: "01", title: "Data Pipelines", description: "ETL/ELT design & implementation", tag: "Ingestion" },
  { num: "02", title: "Orchestration", description: "Airflow, Spark & Kafka", tag: "Processing" },
  { num: "03", title: "Analytics", description: "Power BI & Tableau dashboards", tag: "Visualization" },
];

const lifecycle = [
  { num: "01", name: "Collect", tools: "APIs · SQL · Scrapers" },
  { num: "02", name: "Clean", tools: "Pandas · Power Query" },
  { num: "03", name: "Transform", tools: "Spark · SQL" },
  { num: "04", name: "Analyze", tools: "Python · DAX" },
  { num: "05", name: "Visualize", tools: "Power BI · Tableau" },
];

const About = () => {
  return (
    <Section id="about">
      <SectionHeading
        num="01"
        label="About"
        note="Profile"
        title={
          <>
            System <span className="italic-accent">overview</span>
          </>
        }
      />

      <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        {/* Left: standfirst */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-serif text-2xl sm:text-3xl leading-[1.25] text-pretty">
              I'm a <span className="italic-accent">Data Engineer &amp; Data Analyst</span> specializing in
              designing end-to-end data solutions — from scalable ETL/ELT pipelines and data models
              to the analytics that make them useful.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6 text-[15px] leading-relaxed text-muted-foreground">
              <p className="text-pretty">
                Trained through the <span className="text-foreground">Digital Egypt Pioneers Initiative (DEPI)</span>, the{" "}
                <span className="text-foreground">Information Technology Institute (ITI)</span>, and the{" "}
                <span className="text-foreground">IBM Data Engineering Professional Certificate</span>.
              </p>
              <p className="text-pretty">
                I focus on reliable data architectures, rigorous data quality, and turning complex
                datasets into business-driven insights with measurable impact — built primarily in{" "}
                <span className="text-foreground">Python</span> and <span className="text-foreground">SQL</span>.
              </p>
            </div>
          </Reveal>

          {/* lifecycle — a pipeline diagram with travelling signal */}
          <Reveal delay={0.14}>
            <div className="mt-12 rule-t pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <div className="label">Workflow — full data lifecycle</div>
                <div className="label">05 stages</div>
              </div>
              <ol className="mt-7 flex flex-wrap items-start gap-y-8">
                {lifecycle.map((step, i) => (
                  <li
                    key={step.name}
                    className="flex flex-1 min-w-[9.5rem] items-start gap-4 lg:gap-5"
                  >
                    <div className="group">
                      <span className="index-num">{step.num}</span>
                      <div className="mt-2 font-serif text-xl sm:text-2xl leading-none transition-colors group-hover:text-primary">
                        {step.name}
                      </div>
                      <div className="label mt-2 whitespace-nowrap">{step.tools}</div>
                    </div>
                    {i < lifecycle.length - 1 && (
                      <span
                        className="lifecycle-link"
                        style={{ "--d": `${i * 0.6}s` } as CSSProperties}
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* Right: capability register + education */}
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="label pb-3 rule-b">Core capabilities</div>
            <ul>
              {capabilities.map((c, i) => (
                <motion.li
                  key={c.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group rule-b py-5 flex items-baseline gap-5 transition-colors hover:bg-surface/60"
                >
                  <span className="index-num shrink-0">{c.num}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl leading-none group-hover:text-primary transition-colors">
                        {c.title}
                      </h3>
                      <span className="label shrink-0">{c.tag}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{c.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 panel-rich p-6">
              <div className="label mb-3">Currently pursuing</div>
              <p className="font-serif text-2xl leading-tight">B.Sc. in Data Science</p>
              <p className="text-sm text-muted-foreground mt-2">
                Helwan National University · Expected Jun 2027
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
};

export default About;
