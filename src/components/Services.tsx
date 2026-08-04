import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

type Service = {
  title: string;
  description: string;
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
        tools: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib"],
      },
      {
        title: "Python Data Cleaning",
        description:
          "Deduplicate, normalize, and validate messy datasets with reproducible, context-aware cleaning strategies.",
        tools: ["Pandas", "NumPy", "Seaborn", "Plotly"],
      },
      {
        title: "Excel & Power Query Cleaning",
        description:
          "Restructure spreadsheet data into analysis-ready tables with repeatable Power Query transformations.",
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
        tools: ["Power BI", "DAX", "Power Query"],
      },
      {
        title: "Tableau Dashboards",
        description:
          "Geospatial, cohort, and trend visualizations designed for fast reading and clear decisions.",
        tools: ["Tableau"],
      },
      {
        title: "Excel Reporting",
        description:
          "Pivot-driven operational reports and KPI trackers for teams that live in spreadsheets.",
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
        tools: ["Python", "SQL", "Airflow", "Spark", "Kafka"],
      },
      {
        title: "Warehousing & Modeling",
        description:
          "Dimensional models, SCD handling, and schema optimization for analytical performance.",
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
        tools: ["Scikit-learn", "XGBoost", "Pandas", "NumPy"],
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
        <div key={group.category} className="rule-b py-10 grid lg:grid-cols-12 gap-y-6 lg:gap-x-12">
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
            {group.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: gi * 0.03 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group p-6 transition-colors hover:bg-surface lift"
              >
                <h4 className="font-serif text-xl leading-tight transition-colors group-hover:text-primary">
                  {item.title}
                </h4>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground text-pretty">
                  {item.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tools.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="rule-draw mt-5 block" />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Services;
