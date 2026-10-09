import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

/**
 * Services register.
 * Every offering names the deliverable you actually receive, and groups with an
 * odd number of offerings stretch the last card across both columns so the
 * grid never leaves a hole that reads as missing content.
 */

type Service = {
  title: string;
  description: string;
  outcome: string;
  tools: string[];
};

type Group = {
  num: string;
  category: string;
  items: Service[];
};

const groups: Group[] = [
  {
    num: "01",
    category: "Data Analysis & Cleaning",
    items: [
      {
        title: "Exploratory Data Analysis",
        description:
          "Turn raw datasets into actionable insight through profiling, statistical analysis, and hypothesis-driven exploration.",
        outcome: "A written findings summary with the charts that prove each point",
        tools: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib"],
      },
      {
        title: "Python Data Cleaning",
        description:
          "Deduplicate, normalize, and validate messy datasets with reproducible, context-aware cleaning strategies.",
        outcome: "A rerunnable notebook that turns the raw file into a clean table",
        tools: ["Pandas", "NumPy", "Seaborn", "Plotly"],
      },
      {
        title: "Excel & Power Query Cleaning",
        description:
          "Restructure spreadsheet data into analysis-ready tables with repeatable Power Query transformations.",
        outcome: "A refreshable workbook — the same result every month, no manual edits",
        tools: ["Excel", "Power Query"],
      },
    ],
  },
  {
    num: "02",
    category: "Dashboards & Business Intelligence",
    items: [
      {
        title: "Power BI Dashboards",
        description:
          "Star-schema models, DAX measures, and time intelligence built into dashboards executives actually use.",
        outcome: "A published report with DAX measures, roles, and a documented model",
        tools: ["Power BI", "DAX", "Power Query"],
      },
      {
        title: "Tableau Dashboards",
        description:
          "Geospatial, cohort, and trend visualizations designed for fast reading and clear decisions.",
        outcome: "Interactive views with filters, tooltips, and a mobile layout",
        tools: ["Tableau"],
      },
      {
        title: "Excel Reporting",
        description:
          "Pivot-driven operational reports and KPI trackers for teams that live in spreadsheets.",
        outcome: "A pivot-based tracker with a documented refresh path",
        tools: ["Excel", "Pivot Tables", "Charts"],
      },
    ],
  },
  {
    num: "03",
    category: "Data Engineering",
    items: [
      {
        title: "ETL / ELT Pipelines",
        description:
          "Batch and streaming pipelines with orchestration, retries, and data quality checks baked in.",
        outcome: "Orchestrated jobs with retries, logs, and data-quality checks",
        tools: ["Python", "SQL", "Airflow", "Spark", "Kafka"],
      },
      {
        title: "Warehousing & Modeling",
        description:
          "Dimensional models, SCD handling, and schema optimization for analytical performance.",
        outcome: "A star-schema model with documented grain, keys, and SCD rules",
        tools: ["Snowflake", "Databricks", "SQL", "Schema Design"],
      },
    ],
  },
  {
    num: "04",
    category: "Machine Learning",
    items: [
      {
        title: "Predictive Modeling",
        description:
          "Regression, classification, and clustering pipelines from feature engineering to evaluation.",
        outcome: "A trained model with evaluation metrics and a feature-importance ranking",
        tools: ["Scikit-learn", "XGBoost", "Pandas", "NumPy"],
      },
      {
        title: "Forecasting & Segmentation",
        description:
          "Time-series trends and customer cohorts turned into planning inputs teams can act on.",
        outcome: "A forecast with confidence bands, or a segment profile with sizes and drivers",
        tools: ["Python", "Statsmodels", "Scikit-learn", "SQL"],
      },
    ],
  },
];

const Services = () => (
  <Section id="services">
    <SectionHeading
      num="05"
      label="Services"
      note={`${groups.length} practices`}
      title={
        <>
          What I <span className="italic-accent">deliver</span>
        </>
      }
    />

    <div className="rule-t">
      {groups.map((group, gi) => (
        <div
          key={group.category}
          className="rule-b py-10 grid lg:grid-cols-12 gap-y-6 lg:gap-x-12"
        >
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-4">
              <span className="index-num">{group.num}</span>
              <span className="label">{group.items.length} offerings</span>
            </div>
            <h3 className="mt-4 font-serif text-2xl sm:text-3xl leading-tight max-w-[14ch]">
              {group.category}
            </h3>
          </div>

          <div className="lg:col-span-8 matrix grid sm:grid-cols-2">
            {group.items.map((item, i) => {
              // stretch the trailing card of an odd-count group across both columns
              const wide = i === group.items.length - 1 && group.items.length % 2 === 1;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: gi * 0.03 + i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group p-6 transition-colors hover:bg-surface lift ${
                    wide ? "sm:col-span-2 sm:grid sm:grid-cols-12 sm:gap-8 sm:items-start" : ""
                  }`}
                >
                  <div className={wide ? "sm:col-span-6" : ""}>
                    <h4 className="font-serif text-xl leading-tight transition-colors group-hover:text-primary">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground text-pretty">
                      {item.description}
                    </p>
                  </div>

                  <div className={wide ? "sm:col-span-6 sm:pt-1" : "mt-5"}>
                    <div className="label mb-2">You get</div>
                    <p className="text-[13px] leading-relaxed text-foreground/80 text-pretty">
                      {item.outcome}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tools.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="rule-draw mt-5 block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Services;
