import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

const skillCategories = [
  { num: "01", title: "Programming", skills: ["Python", "SQL", "R", "DAX"] },
  { num: "02", title: "Python Libraries", skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "XGBoost"] },
  { num: "03", title: "Big Data & Engineering", skills: ["Hadoop", "Spark", "Flink", "Kafka", "Hive", "HBase", "Airflow", "Flume", "ZooKeeper", "Elasticsearch"] },
  { num: "04", title: "Visualization & BI", skills: ["Power BI", "Tableau", "Streamlit", "Excel", "KPI Dashboards"] },
  { num: "05", title: "ETL & Integration", skills: ["SSIS", "SSRS", "Power Query", "Snowflake", "Databricks", "Neo4j"] },
  { num: "06", title: "Databases & Modeling", skills: ["Relational Databases", "NoSQL", "Schema Design", "Data Warehousing", "SCD Type 2"] },
  { num: "07", title: "ML & Analytics", skills: ["Regression", "Classification", "Clustering", "NLP", "Time-Series Forecasting"] },
  { num: "08", title: "Tools", skills: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Docker"] },
];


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

      {/* Tabular register — category rail + inline stack */}
      <div className="rule-t">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group rule-b py-6 grid lg:grid-cols-12 gap-y-4 lg:gap-x-12 transition-colors hover:bg-surface/50"
          >
            <div className="lg:col-span-4 flex items-baseline gap-4">
              <span className="index-num shrink-0">{category.num}</span>
              <h3 className="font-serif text-2xl sm:text-3xl leading-none transition-colors group-hover:text-primary">
                {category.title}
              </h3>
            </div>
            <div className="lg:col-span-8 flex flex-wrap items-start gap-1.5">
              {category.skills.map((skill) => (
                <span key={skill} className="chip chip-live">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
