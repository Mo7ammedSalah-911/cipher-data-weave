import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

/**
 * Skills register with depth.
 * Every skill carries a level (3 core · 2 advanced · 1 working) and each
 * category names the projects it was actually used in, so the list reads as
 * evidence rather than a keyword dump.
 */

type Skill = { name: string; lvl: 1 | 2 | 3 };

const skillCategories: {
  num: string;
  title: string;
  usedIn: string;
  skills: Skill[];
}[] = [
  {
    num: "01",
    title: "Programming",
    usedIn: "01 · 03 · 05",
    skills: [
      { name: "Python", lvl: 3 },
      { name: "SQL", lvl: 3 },
      { name: "R", lvl: 2 },
      { name: "DAX", lvl: 2 },
    ],
  },
  {
    num: "02",
    title: "Python Libraries",
    usedIn: "03 · 04 · 06",
    skills: [
      { name: "Pandas", lvl: 3 },
      { name: "NumPy", lvl: 3 },
      { name: "Matplotlib", lvl: 3 },
      { name: "Seaborn", lvl: 2 },
      { name: "Scikit-learn", lvl: 2 },
      { name: "XGBoost", lvl: 2 },
    ],
  },
  {
    num: "03",
    title: "Big Data & Engineering",
    usedIn: "01 · 02",
    skills: [
      { name: "Spark", lvl: 3 },
      { name: "Kafka", lvl: 3 },
      { name: "Hadoop", lvl: 2 },
      { name: "Hive", lvl: 2 },
      { name: "Airflow", lvl: 2 },
      { name: "Elasticsearch", lvl: 2 },
      { name: "Flink", lvl: 1 },
      { name: "HBase", lvl: 1 },
      { name: "Flume", lvl: 1 },
      { name: "ZooKeeper", lvl: 1 },
    ],
  },
  {
    num: "04",
    title: "Visualization & BI",
    usedIn: "03 · 05 · 07",
    skills: [
      { name: "Power BI", lvl: 3 },
      { name: "Tableau", lvl: 3 },
      { name: "Streamlit", lvl: 3 },
      { name: "Excel", lvl: 3 },
      { name: "KPI Dashboards", lvl: 3 },
    ],
  },
  {
    num: "05",
    title: "ETL & Integration",
    usedIn: "02 · 05 · 06",
    skills: [
      { name: "Power Query", lvl: 3 },
      { name: "Snowflake", lvl: 3 },
      { name: "Databricks", lvl: 2 },
      { name: "Neo4j", lvl: 2 },
      { name: "SSIS", lvl: 2 },
      { name: "SSRS", lvl: 2 },
    ],
  },
  {
    num: "06",
    title: "Databases & Modeling",
    usedIn: "02 · 03 · 07",
    skills: [
      { name: "Relational Databases", lvl: 3 },
      { name: "Schema Design", lvl: 3 },
      { name: "Data Warehousing", lvl: 3 },
      { name: "NoSQL", lvl: 2 },
      { name: "SCD Type 2", lvl: 2 },
    ],
  },
  {
    num: "07",
    title: "ML & Analytics",
    usedIn: "01 · 03 · 08",
    skills: [
      { name: "Regression", lvl: 3 },
      { name: "Classification", lvl: 2 },
      { name: "Clustering", lvl: 2 },
      { name: "NLP", lvl: 2 },
      { name: "Time-Series Forecasting", lvl: 2 },
    ],
  },
  {
    num: "08",
    title: "Tools",
    usedIn: "All projects",
    skills: [
      { name: "Git", lvl: 3 },
      { name: "GitHub", lvl: 3 },
      { name: "Jupyter Notebook", lvl: 3 },
      { name: "VS Code", lvl: 3 },
      { name: "Docker", lvl: 2 },
    ],
  },
];

const levels = [
  { lvl: 3, name: "Core" },
  { lvl: 2, name: "Advanced" },
  { lvl: 1, name: "Working" },
];

const Depth = ({ lvl }: { lvl: number }) => (
  <span className="flex gap-1 shrink-0" aria-label={`Level ${lvl} of 3`}>
    {[1, 2, 3].map((i) => (
      <span key={i} className="depth-seg" data-on={i <= lvl} />
    ))}
  </span>
);

/**
 * Tool icons — official brand marks from the simple-icons CDN, rendered
 * muted and warming to copper on hover. Tools without a brand mark simply
 * render no icon.
 */
const toolIcons: Record<string, string> = {
  Python: "python",
  SQL: "sqlite",
  R: "r",
  Pandas: "pandas",
  NumPy: "numpy",
  Matplotlib: "plotly",
  "Scikit-learn": "scikitlearn",
  XGBoost: "xgboost",
  Spark: "apachespark",
  Kafka: "apachekafka",
  Hadoop: "apachehadoop",
  Hive: "apachehive",
  Airflow: "apacheairflow",
  Elasticsearch: "elasticsearch",
  Flink: "apacheflink",
  HBase: "apachehbase",
  ZooKeeper: "apachezookeeper",
  "Power BI": "powerbi",
  Tableau: "tableau",
  Streamlit: "streamlit",
  Excel: "microsoftexcel",
  Snowflake: "snowflake",
  Databricks: "databricks",
  Neo4j: "neo4j",
  Git: "git",
  GitHub: "github",
  "Jupyter Notebook": "jupyter",
  "VS Code": "visualstudiocode",
  Docker: "docker",
};

const ToolIcon = ({ name }: { name: string }) => {
  const slug = toolIcons[name];
  if (!slug) return null;
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/8b93a7`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="tool-icon w-4 h-4 shrink-0 opacity-70 transition-opacity group-hover/skill:opacity-100"
    />
  );
};

const Skills = () => {
  return (
    <Section id="skills">
      <SectionHeading
        num="04"
        label="Skills"
        note="08 modules"
        title={
          <>
            System <span className="italic-accent">architecture</span>
          </>
        }
      />

      {/* legend — explains the depth meter before any skill is read */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rule-t flex flex-wrap items-center gap-x-8 gap-y-3 py-3"
      >
        <span className="label">Depth</span>
        {levels.map((l) => (
          <span key={l.lvl} className="flex items-center gap-3">
            <Depth lvl={l.lvl} />
            <span className="label">{l.name}</span>
          </span>
        ))}
        <span className="label ml-auto hidden lg:inline">Used in — project index</span>
      </motion.div>

      <div>
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group rule-b py-7 grid lg:grid-cols-12 gap-y-5 lg:gap-x-12 transition-colors hover:bg-surface/50"
          >
            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-4">
                <span className="index-num shrink-0">{category.num}</span>
                <h3 className="font-serif text-2xl sm:text-3xl leading-none transition-colors group-hover:text-primary">
                  {category.title}
                </h3>
              </div>
              <a
                href="#projects"
                className="label label-accent mt-3 ml-[calc(2ch+1rem)] inline-flex items-center gap-1.5 opacity-70 transition-opacity hover:opacity-100"
              >
                Used in {category.usedIn}
              </a>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-1 items-start">
              {category.skills.map((skill, si) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: si * 0.035 }}
                  className="group/skill flex items-center justify-between gap-4 rule-b py-2.5"
                >
                  <span className="flex items-center gap-2.5 text-[14px] leading-none text-muted-foreground transition-colors hover:text-foreground">
                    <ToolIcon name={skill.name} />
                    {skill.name}
                  </span>
                  <Depth lvl={skill.lvl} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
