import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

const skillCategories = [
  { num: "01", title: "Programming", skills: ["Python", "SQL", "DAX"] },
  { num: "02", title: "Data Engineering", skills: ["ETL/ELT Pipelines", "Data Modeling", "Pipeline Orchestration", "Data Quality", "Data Integration"] },
  { num: "03", title: "Data Analysis", skills: ["Pandas", "NumPy", "Exploratory Analysis", "Statistical Analysis", "Data Cleaning"] },
  { num: "04", title: "Business Intelligence", skills: ["Power BI", "Tableau", "Excel", "KPI Dashboards", "Data Visualization"] },
  { num: "05", title: "Databases", skills: ["Relational Databases", "Schema Design", "Performance Optimization", "NoSQL"] },
  { num: "06", title: "Big Data & Cloud", skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow", "AWS", "Azure", "GCP"] },
  { num: "07", title: "Tools & DevOps", skills: ["Git", "Docker", "Kubernetes", "SSIS", "SSRS"] },
];

const Skills = () => {
  return (
    <Section id="skills">
      <SectionHeading
        num="04"
        label="Skills"
        note="07 modules"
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
                <span key={skill} className="chip">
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
