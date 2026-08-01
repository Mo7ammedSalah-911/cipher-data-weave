import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

const experiences = [
  {
    num: "01",
    title: "Data Engineer Intern",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Cairo, Egypt",
    period: "Dec 2025 — Present",
    stage: "Production",
    highlights: [
      "Designed and maintained ETL/ELT pipelines to support analytics platforms and enterprise reporting",
      "Cleaned, transformed, and integrated data using Python (Pandas) and advanced SQL",
      "Optimized relational database schemas to improve query performance and data accessibility",
      "Applied best practices in data modeling, pipeline orchestration, and data quality assurance",
      "Collaborated with engineering and analytics teams to deliver scalable, production-ready data solutions",
    ],
  },
  {
    num: "02",
    title: "Data Engineering Intern",
    company: "Coursera — IBM Data Engineering Professional Certificate",
    location: "Online",
    period: "Dec 2025 — Present",
    stage: "Processing",
    highlights: [
      "Completed an industry-aligned data engineering program focused on practical, job-ready skills",
      "Built ETL pipelines using Python and SQL for data ingestion, transformation, and loading",
      "Worked with relational and NoSQL databases and modern data warehousing concepts",
      "Implemented batch and streaming data pipelines using Apache Spark, Hadoop, Airflow, and Kafka",
      "Earned the IBM Data Engineering Professional Certificate",
    ],
  },
  {
    num: "03",
    title: "Business Intelligence Intern",
    company: "Information Technology Institute (ITI)",
    location: "Cairo, Egypt",
    period: "Sep 2025 — Oct 2025",
    stage: "Analytics",
    highlights: [
      "Developed interactive dashboards using Power BI and Tableau to visualize key business KPIs",
      "Wrote optimized SQL queries to support analytical reporting and performance analysis",
      "Performed data validation, reconciliation, and transformation using Power Query, DAX, SSIS, and SSRS",
      "Delivered actionable insights to stakeholders through structured BI workflows",
    ],
  },
];

const Experience = () => {
  return (
    <Section id="experience">
      <SectionHeading
        num="02"
        label="Experience"
        note={`${experiences.length} engagements`}
        title={
          <>
            Pipeline <span className="italic-accent">stages</span>
          </>
        }
      />

      <div className="rule-t">
        {experiences.map((exp, index) => (
          <motion.article
            key={exp.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group rule-b py-10 lg:py-14 grid lg:grid-cols-12 gap-y-6 lg:gap-x-12"
          >
            {/* meta rail */}
            <div className="lg:col-span-4 xl:col-span-3">
              <div className="flex items-baseline gap-4">
                <span className="index-num">{exp.num}</span>
                <span className="label">{exp.stage}</span>
              </div>
              <div className="mt-4 text-sm text-muted-foreground font-mono">{exp.period}</div>
              <div className="mt-1 text-sm text-muted-foreground font-mono">{exp.location}</div>
            </div>

            {/* body */}
            <div className="lg:col-span-8 xl:col-span-9">
              <h3 className="font-serif text-3xl sm:text-4xl leading-[1.05] transition-colors group-hover:text-primary">
                {exp.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{exp.company}</p>

              <ul className="mt-7 grid sm:grid-cols-2 gap-x-10">
                {exp.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="rule-t py-3 flex gap-4 text-[13.5px] leading-relaxed text-muted-foreground"
                  >
                    <span className="index-num pt-1 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-pretty">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
