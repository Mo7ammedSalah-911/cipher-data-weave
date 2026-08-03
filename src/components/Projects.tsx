import { useState } from "react";
import { ArrowUpRight, X, Github } from "lucide-react";
import { motion, AnimatePresence, type Easing } from "framer-motion";
import { Section, SectionHeading, Reveal } from "./Editorial";

type Project = {
  num: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  type: string;
  hasDetails?: boolean;
};

const projects: Project[] = [
  {
    num: "01",
    title: "DataDose — Clinical Decision Intelligence Platform",
    description:
      "Built a real-time prescription analytics pipeline with Kafka, PySpark on Databricks, and Snowflake. Designed a dimensional warehouse with SCD Type 2, patient tokenization, and Neo4j clinical knowledge integration, surfaced through Power BI dashboards tracking drug interactions, prescription trends, and operational KPIs.",
    tags: ["Kafka", "PySpark", "Databricks", "Snowflake", "Neo4j", "Power BI", "SCD Type 2"],
    github: "https://datadoseinfo.lovable.app/",
    type: "Streaming Platform",
  },
  {
    num: "02",
    title: "Egypt Real Estate 2026 — End-to-End Analytics",
    description:
      "Analyzed 39,713 property listings end to end — engineered price per sqm, amenity count, and furnishing indicators, trained Random Forest, XGBoost, and Logistic Regression pipelines, applied TF-IDF, LDA, and sentiment analysis to listing text, and modeled a star-schema Power BI dataset with DAX time intelligence plus Tableau geospatial and rental-yield views.",
    tags: ["Python", "SQL", "Power BI", "Tableau", "XGBoost", "NLP", "Star Schema"],
    github: "https://github.com/MohammedAhmed-01/Egypt_Real_Estate_Data_Analysis_2026/tree/main",
    type: "Analytics + ML",
  },
  {
    num: "03",
    title: "Global COVID-19 Pandemic Analysis — ViraLens",
    description:
      "Built an end-to-end COVID-19 analytics pipeline using real-world pandemic data from Our World in Data. Cleaned and transformed large-scale time-series datasets, handled complex missing values with context-aware strategies, engineered analytical features, and developed interactive Power BI & Streamlit dashboards for global trend analysis.",
    tags: ["Python", "Pandas", "Power BI", "Streamlit", "Data Cleaning", "Time Series", "Feature Engineering"],
    github: "https://github.com/MohammedAhmed-01/Global-COVID-19-Pandemic-Analysis",
    type: "Data Analytics",
    hasDetails: true,
  },
  {
    num: "04",
    title: "Customer Churn Analysis — Telecom Industry",
    description:
      "Built a complete data pipeline for telecom churn analysis — ingested raw customer data, cleaned and transformed it using Python & Pandas, engineered predictive features, and delivered statistical insights to identify key churn drivers.",
    tags: ["Python", "Pandas", "Scikit-learn", "ETL", "EDA"],
    github: "https://github.com/MohammedAhmed-01/Customer-Churn-Analysis-Telecom-Industry",
    type: "ETL Pipeline",
  },
  {
    num: "05",
    title: "Hospital Healthcare Analytics Dashboard",
    description:
      "Designed an interactive Power BI dashboard analyzing hospital operations and financials. Transformed raw healthcare data using Power Query, built DAX measures for KPIs, and delivered actionable insights on patient flow and departmental performance.",
    tags: ["Power BI", "DAX", "Power Query", "KPI Design", "Data Modeling"],
    github: "https://github.com/MohammedAhmed-01/Hospital-Healthcare-Analytics-Dashboard",
    type: "BI Dashboard",
  },
  {
    num: "06",
    title: "Used Car Price Prediction — ML Regression",
    description:
      "Built a data pipeline for used car price prediction — cleaned and transformed raw listings data, engineered features from structured datasets, and trained regression models to deliver pricing insights.",
    tags: ["Python", "Pandas", "Scikit-learn", "Data Cleaning", "SQL"],
    github: "https://github.com/MohammedAhmed-01/Used-Car-Price-Prediction-Machine-Learning-Regression-Project",
    type: "ML Pipeline",
  },
];


const pipeline = [
  "Raw Data",
  "Data Cleaning",
  "Missing Value Handling",
  "Feature Engineering",
  "EDA",
  "Visualization",
  "Dashboard Development",
  "Insight Generation",
];

const insights = [
  "High testing increases reported cases",
  "Raw numbers are misleading without normalization",
  "Vaccination reduced severity more than spread",
  "Data inconsistency affects cross-country comparisons",
];

const easeOut: Easing = [0.16, 1, 0.3, 1];

const Projects = () => {
  const [openDetails, setOpenDetails] = useState(false);

  return (
    <Section id="projects">
      <SectionHeading
        num="03"
        label="Projects"
        note="Selected work"
        title={
          <>
            Data <span className="italic-accent">workflows</span>
          </>
        }
      />

      {/* Cinematic alternating rows */}
      <div className="rule-t">
        {projects.map((project, index) => {
          const flip = index % 2 === 1;
          return (
            <motion.article
              key={project.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.8, delay: 0.05, ease: easeOut }}
              onClick={project.hasDetails ? () => setOpenDetails(true) : undefined}
              className={`group relative rule-b py-12 lg:py-16 grid lg:grid-cols-12 gap-y-6 lg:gap-x-12 transition-colors ${
                project.hasDetails ? "cursor-pointer" : ""
              } hover:bg-surface/50`}
            >
              {/* index rail */}
              <div className={`lg:col-span-3 ${flip ? "lg:order-3 lg:text-right" : ""}`}>
                <div className={`flex items-baseline gap-4 ${flip ? "lg:justify-end" : ""}`}>
                  <span className="index-num">{project.num}</span>
                  <span className="label">{project.type}</span>
                </div>
                <div className={`mt-6 hidden lg:flex ${flip ? "justify-end" : ""}`}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="label link-underline inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    Repository <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* title + copy */}
              <div className={`lg:col-span-9 ${flip ? "lg:order-1" : ""}`}>
                <h3 className="font-serif text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.02] max-w-[20ch] transition-colors group-hover:text-primary">
                  {project.title}
                </h3>

                <div className="mt-6 grid sm:grid-cols-12 gap-x-10 gap-y-5">
                  <p className="sm:col-span-7 text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
                    {project.description}
                  </p>
                  <div className="sm:col-span-5">
                    <div className="label mb-3">Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.hasDetails && (
                      <div className="label label-accent mt-5 inline-flex items-center gap-2">
                        Read case study <ArrowUpRight className="w-3 h-3" />
                      </div>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="label link-underline mt-5 lg:hidden inline-flex items-center gap-1.5"
                    >
                      Repository <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="pt-8 flex justify-end">
          <a
            href="https://github.com/MohammedAhmed-01"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            View more on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </Reveal>

      {/* ViraLens case study */}
      <AnimatePresence>
        {openDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center p-0 sm:p-6 bg-background/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setOpenDetails(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.45, ease: easeOut }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl my-0 sm:my-8 bg-background border"
              style={{ borderColor: "var(--rule-strong)" }}
            >
              <button
                onClick={() => setOpenDetails(false)}
                className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-colors bg-background"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-12 space-y-14">
                {/* masthead */}
                <header>
                  <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                    <span className="label">
                      <span className="label-accent">Case study</span>
                      <span className="mx-2 opacity-40">/</span>Data Analytics
                    </span>
                    <span className="label hidden sm:inline">2025</span>
                  </div>
                  <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                    Global COVID-19 Pandemic Analysis — <span className="italic-accent">ViraLens</span>
                  </h3>
                  <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                    An end-to-end analytics pipeline turning messy global pandemic data into clear,
                    comparable insight. Built on real-world data from Our World in Data, ViraLens handles
                    395K+ time-series rows across 80+ indicators with context-aware cleaning, engineered
                    features, and interactive dashboards in Power BI and Streamlit.
                  </p>
                </header>

                {/* dataset ledger */}
                <section>
                  <div className="label pb-3 rule-b">Dataset</div>
                  <dl className="grid sm:grid-cols-4 matrix">
                    {[
                      ["Source", "Our World in Data"],
                      ["Rows", "395,312"],
                      ["Columns", "80+"],
                      ["Type", "Time-series, multi-country"],
                    ].map(([k, v]) => (
                      <div key={k} className="p-5">
                        <dt className="label">{k}</dt>
                        <dd className="font-serif text-xl mt-3 leading-tight">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                {/* stack */}
                <section>
                  <div className="label pb-3 rule-b">Tech stack</div>
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {["Python", "Pandas", "NumPy", "Power BI", "Streamlit", "Matplotlib", "Plotly"].map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </section>

                {/* pipeline */}
                <section>
                  <div className="label pb-3 rule-b">Project pipeline</div>
                  <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                    {pipeline.map((step, i) => (
                      <li key={step} className="p-5">
                        <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                        <div className="mt-4 text-sm leading-snug">{step}</div>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* missing values */}
                <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-serif text-3xl leading-tight">The missing values challenge</h4>
                    <span className="label label-accent shrink-0">Most critical</span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                    Missing values in this dataset were <span className="text-foreground">not random</span>. Many
                    countries reported metrics inconsistently — different cadences, indicators and start dates — so
                    naive imputation would have silently distorted every comparison.
                  </p>
                  <ul className="mt-6">
                    {[
                      "Built context-aware strategies per indicator and per country",
                      "Used Forward Fill selectively for cumulative metrics like total_cases & total_vaccinations",
                      "Applied Interpolation only where time-continuity was statistically valid",
                      "Intentionally preserved NaN where reporting was absent — to avoid fabricating signal",
                    ].map((item, i) => (
                      <li key={item} className="rule-t py-3 flex gap-4 text-sm text-muted-foreground">
                        <span className="index-num pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* feature engineering */}
                <section>
                  <div className="label pb-3 rule-b">Feature engineering</div>
                  <ul className="grid sm:grid-cols-2 matrix">
                    {[
                      "Rolling 7-day averages for cases, deaths & vaccinations",
                      "Per-million normalization for fair country comparison",
                      "Case fatality & positivity ratios from raw counts",
                      "Wave/phase tagging based on growth-rate inflection",
                    ].map((f) => (
                      <li key={f} className="p-5 text-sm text-muted-foreground">
                        {f}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* dashboards */}
                <section>
                  <div className="label pb-3 rule-b">Dashboard showcase</div>
                  <div className="grid sm:grid-cols-2 matrix">
                    {[
                      { name: "Power BI", items: ["KPI indicators", "Country slicers", "Comparative visuals", "Trend analysis"] },
                      { name: "Streamlit", items: ["Interactive filters", "Dynamic charts", "Real-time exploration", "Shareable web app"] },
                    ].map((d) => (
                      <div key={d.name} className="p-6">
                        <h5 className="font-serif text-2xl">{d.name}</h5>
                        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                          {d.items.map((i) => (
                            <li key={i} className="rule-t pt-2">{i}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* insights */}
                <section>
                  <div className="label pb-3 rule-b">Key insights</div>
                  <ul className="grid sm:grid-cols-2 matrix">
                    {insights.map((ins, i) => (
                      <li key={ins} className="p-5">
                        <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                        <p className="mt-3 text-sm text-muted-foreground text-pretty">{ins}</p>
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                  <a
                    href="https://github.com/MohammedAhmed-01/Global-COVID-19-Pandemic-Analysis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid sheen"
                  >
                    <Github className="w-3.5 h-3.5" /> View on GitHub
                  </a>
                  <button onClick={() => setOpenDetails(false)} className="btn-ghost">
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default Projects;
