import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Editorial";

export const experiences = [
  {
    num: "01",
    title: "Business Intelligence & Data Analysis Trainee",
    company: 'eYouth · Internship · "Link" Program',
    location: "Cairo, Egypt · Remote",
    period: "Oct 2026 – Nov 2026 · 2 mos",
    stage: "Business Intelligence",
    highlights: [
      "Developed hands-on expertise in Power BI, Excel, Power Pivot, Pivot Tables, and DAX through applied project-based training",
      "Executed end-to-end idempotent data workflows, including data cleaning, NULL handling, Star Schema modeling with strict 1:N cardinality, and metric validation on real-world datasets",
      "Engineered interactive Power BI dashboards and non-additive KPI measures, choosing chart types to support accurate decision-making",
      "Translated analytical findings into actionable business recommendations through data storytelling and stakeholder reporting",
    ],
  },
  {
    num: "02",
    title: "Data Analyst — iCareer",
    company: "Digitera Program · Data Analysis Track (iCareer × EraaSoft)",
    location: "Cairo, Egypt · Remote",
    period: "Sep 2026",
    stage: "Workforce Analytics",
    highlights: [
      "Selected for the Digitera Program – Data Analysis Track, delivered by iCareer × EraaSoft",
      "Developing hands-on expertise in SQL, Python, Data Analysis, Data Visualization, and Business Intelligence",
      "Working with real-world datasets to perform data cleaning, analysis, visualization, and insight generation",
      "Translating analytical findings into meaningful business insights and data-driven decisions",
      "Strengthening technical and professional skills through project-based training and career coaching",
    ],
  },
  {
    num: "03",
    title: "Data Analysis Using AI — Internship",
    company: "Orange Digital Center (ODC) Egypt, in collaboration with Instant",
    location: "Dokki, Giza, Egypt · On-site",
    period: "Aug 2026 · 1 mo",
    stage: "AI Analytics",
    highlights: [
      "Participated in the Data Analysis Using AI Training Program, delivered by Orange Digital Center (ODC) in collaboration with Instant",
      "Applied data cleaning, preparation, and exploratory data analysis (EDA) across practical projects and hands-on exercises",
      "Designed data models and databases, then translated datasets into interactive dashboards and visualizations",
      "Covered predictive analysis fundamentals, automated data analysis workflows, and presented data-driven insights",
    ],
  },
  {
    num: "04",
    title: "Big Data Engineer — NTI / Huawei Egypt",
    company: "National Telecommunication Institute (NTI) / Huawei Egypt",
    location: "Cairo, Egypt",
    period: "Aug 2026 – Sep 2026",
    stage: "Big Data",
    highlights: [
      "Developing practical knowledge of enterprise Big Data architectures and distributed data processing as part of the Huawei Certified Big Data Associate (H13-711) program",
      "Building hands-on knowledge across the Hadoop ecosystem, including HDFS, YARN, MapReduce, Hive, and HBase",
      "Developing practical understanding of distributed processing technologies including Apache Spark and Flink",
      "Exploring streaming and messaging technologies including Kafka and Flume for high-throughput data workflows",
      "Studying distributed storage, NoSQL databases, search technologies, and scalable data architectures",
      "Built the US Stocks Big Data Platform (20 GB) capstone project — a Kafka + Spark streaming pipeline feeding a MinIO Parquet lake, SparkSQL analytics, PostgreSQL serving layer, Power BI dashboards, Airflow orchestration, ML forward-return modeling, and a RAG/GenAI layer, all containerized with Docker",
      "Completed the Huawei Certified Big Data Associate (H13-711) certification program",
    ],
  },
  {
    num: "05",
    title: "Advanced Data Analytics — Summer Training",
    company: "MCIT Initiative — NTI & ITIDA",
    location: "Cairo, Egypt",
    period: "Jul 2026 – Aug 2026",
    stage: "Analytics",
    highlights: [
      "Applied Python, R, Power BI, Tableau, and Excel across end-to-end analytics case studies",
      "Performed statistical analysis, regression, time-series forecasting, clustering, and NLP",
      "Built interactive dashboards translating raw datasets into decision-ready insights",
      "Presented findings and recommendations from real-world business scenarios",
    ],
  },
  {
    num: "06",
    title: "Data Engineering Track",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Cairo, Egypt",
    period: "Dec 2025 – Jul 2026",
    stage: "Production",
    highlights: [
      "Designed and maintained ETL/ELT pipelines supporting analytics platforms and enterprise reporting",
      "Cleaned, transformed, and integrated data at scale using Python (Pandas) and advanced SQL",
      "Optimized relational schemas to improve query performance and data accessibility",
      "Applied best practices in data modeling, pipeline orchestration, and data quality assurance",
    ],
  },
  {
    num: "07",
    title: "IBM Data Engineering Professional Certificate",
    company: "Coursera — IBM",
    location: "Online",
    period: "Dec 2025 – Sep 2026",
    stage: "Processing",
    highlights: [
      "Built ETL pipelines with Python and SQL for ingestion, transformation, and loading",
      "Worked with relational, NoSQL, and data warehousing technologies",
      "Implemented batch and streaming pipelines using Spark, Hadoop, Airflow, and Kafka",
      "Industry-aligned program focused on production-ready data engineering skills",
    ],
  },
  {
    num: "08",
    title: "Business Intelligence — Summer Training",
    company: "Information Technology Institute (ITI)",
    location: "Cairo, Egypt",
    period: "Sep 2025 – Oct 2025",
    stage: "Reporting",
    highlights: [
      "Developed interactive dashboards in Power BI and Tableau to visualize business KPIs",
      "Wrote optimized SQL queries supporting analytical reporting and performance analysis",
      "Performed data validation and transformation using Power Query, DAX, SSIS, and SSRS",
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
            <div className="lg:col-span-4 xl:col-span-3 lg:pl-7 relative">
              <span className="stage-marker" aria-hidden="true" />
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
                    className="rule-t py-3 flex gap-4 text-[14px] leading-relaxed text-foreground/80"
                  >
                    <span className="index-num pt-1 shrink-0 opacity-70">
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
