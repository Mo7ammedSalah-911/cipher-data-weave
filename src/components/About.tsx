import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeading, Reveal } from "./Editorial";

const capabilities = [
  { num: "01", title: "Data Engineering", description: "Python, SQL, Spark & Kafka pipelines", tag: "ETL / ELT" },
  { num: "02", title: "Data Platforms", description: "Airflow, Snowflake & Databricks", tag: "Scale" },
  { num: "03", title: "Analytics & BI", description: "Power BI, Tableau, DAX & Power Query", tag: "Decisions" },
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
    <Section id="about" noRule className="pt-8 lg:pt-14">
      <SectionHeading
        num="01"
        label="About"
        note="Profile"
        title={
          <>
            From raw data to <span className="italic-accent">decisions</span>
          </>
        }
      />

      <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        {/* Left: standfirst */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-serif text-2xl sm:text-3xl leading-[1.25] text-pretty">
              I'm a <span className="italic-accent">Data &amp; Analytics Engineer</span> focused on turning
              raw data into reliable pipelines, meaningful insights, and practical business intelligence.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6 text-[15px] leading-relaxed text-muted-foreground">
              <p className="text-pretty">
                My work spans the full data lifecycle: collecting, cleaning, and transforming data into
                analytical models, workflows, and interactive dashboards. I use{" "}
                <span className="text-foreground">Python, SQL, Spark, Kafka, and Airflow</span> to build
                dependable ETL/ELT solutions.
              </p>
              <p className="text-pretty">
                For analytics and BI, I work with{" "}
                <span className="text-foreground">Power BI, Tableau, DAX, and Power Query</span> to shape
                complex datasets into useful dashboards, KPIs, and recommendations. I’m developing my
                expertise through <span className="text-foreground">DEPI, ITI, NTI, and Huawei</span>, alongside
                the IBM Data Engineering Professional Certificate.
              </p>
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

      {/* lifecycle — full-width pipeline diagram with travelling signal */}
      <Reveal delay={0.1}>
        <div className="mt-14 rule-t pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <div className="label">Workflow — full data lifecycle</div>
            <div className="label">05 stages</div>
          </div>
          <ol className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
            {lifecycle.map((step, i) => (
              <li key={step.name} className="group relative">
                <span className="index-num">{step.num}</span>
                <div className="mt-2 font-serif text-xl sm:text-2xl leading-none transition-colors group-hover:text-primary">
                  {step.name}
                </div>
                <div className="label mt-2">{step.tools}</div>
                {i < lifecycle.length - 1 && (
                  <span
                    className="lifecycle-link hidden lg:block"
                    style={{ "--d": `${i * 0.6}s` } as CSSProperties}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
};

export default About;
