// Single source of portfolio content — all three themes render from this.

export const IDENTITY = {
  name: "Mohammed Salah",
  role: "Data Engineer & Data Analyst",
  tagline:
    "I design pipelines and analytics that turn raw, messy data into decisions companies can actually act on.",
  location: "Giza, Egypt",
  email: "mohammedsalahemam01@gmail.com",
  phone: "+20 115 427 4602",
  linkedin: "https://www.linkedin.com/in/mohammed-01-salah",
  github: "https://github.com/MohammedAhmed-01",
  cv: "/Mohammed_Salah_Data_Engineer.pdf",
  photo: "/src/assets/mohammed-photo.jpeg",
};

export const ABOUT = {
  headline: "The full data lifecycle, engineered end-to-end.",
  paragraphs: [
    "I'm a Data Engineer and Data Analyst focused on the whole pipeline — from ingestion to insight. I build ETL/ELT workflows in Python and SQL, design warehouse-friendly data models, and turn the output into Power BI and Tableau dashboards that answer business questions.",
    "My training runs through the Digital Egypt Pioneers Initiative (DEPI), the Information Technology Institute (ITI) BI track, and the IBM Data Engineering Professional Certificate on Coursera — grounded further by a B.Sc. in Data Science at Helwan National University (expected Jun 2027).",
    "Workflow: Collect → Clean → Transform → Analyze → Visualize. Priorities: reliability, data quality, and insights that survive contact with a boardroom.",
  ],
  facts: [
    { k: "Based", v: "Giza, Egypt" },
    { k: "Focus", v: "Data Engineering · BI · Analytics" },
    { k: "Stack", v: "Python · SQL · Spark · Airflow · Power BI" },
    { k: "Studying", v: "B.Sc. Data Science — Helwan Nat. Univ." },
  ],
};

export const SKILL_GROUPS: { title: string; skills: string[] }[] = [
  { title: "Programming", skills: ["Python", "SQL", "DAX"] },
  { title: "Data Engineering", skills: ["ETL/ELT Pipelines", "Data Modeling", "Pipeline Orchestration", "Data Quality", "Data Integration"] },
  { title: "Data Analysis", skills: ["Pandas", "NumPy", "Exploratory Analysis", "Statistical Analysis", "Data Cleaning"] },
  { title: "Business Intelligence", skills: ["Power BI", "Tableau", "Excel", "KPI Dashboards", "Data Visualization"] },
  { title: "Databases", skills: ["Relational Databases", "Schema Design", "Performance Optimization", "NoSQL"] },
  { title: "Big Data & Cloud", skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow", "AWS", "Azure", "GCP"] },
  { title: "Tools & DevOps", skills: ["Git", "Docker", "Kubernetes", "SSIS", "SSRS"] },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  short: string;
  long: string;
  tags: string[];
  github: string;
  type: string;
  year: string;
  impact: string;
};

export const PROJECTS: Project[] = [
  {
    id: "viralens",
    index: "01",
    title: "ViraLens — Global COVID-19 Pandemic Analysis",
    short: "End-to-end COVID-19 analytics on 395K+ time-series rows across 80+ indicators.",
    long: "Built an end-to-end COVID-19 analytics pipeline using real-world pandemic data from Our World in Data. Cleaned and transformed large-scale time-series datasets, handled complex missing values with context-aware strategies, engineered analytical features, and developed interactive Power BI & Streamlit dashboards for global trend analysis.",
    tags: ["Python", "Pandas", "Power BI", "Streamlit", "Time Series", "Feature Engineering"],
    github: "https://github.com/MohammedAhmed-01/Global-COVID-19-Pandemic-Analysis",
    type: "Data Analytics",
    year: "2025",
    impact: "395K rows · 80+ indicators",
  },
  {
    id: "churn",
    index: "02",
    title: "Customer Churn Analysis — Telecom Industry",
    short: "Full pipeline from raw customer data to statistical churn drivers.",
    long: "Built a complete data pipeline for telecom churn analysis — ingested raw customer data, cleaned and transformed it using Python & Pandas, engineered predictive features, and delivered statistical insights to identify key churn drivers.",
    tags: ["Python", "Pandas", "ETL", "Statistical Analysis", "EDA"],
    github: "https://github.com/MohammedAhmed-01/Customer-Churn-Analysis-Telecom-Industry",
    type: "ETL Pipeline",
    year: "2025",
    impact: "Churn drivers → retention",
  },
  {
    id: "hospital",
    index: "03",
    title: "Hospital Healthcare Analytics Dashboard",
    short: "Interactive Power BI dashboard for hospital operations & finance.",
    long: "Designed an interactive Power BI dashboard analyzing hospital operations and financials. Transformed raw healthcare data using Power Query, built DAX measures for KPIs, and delivered actionable insights on patient flow and departmental performance.",
    tags: ["Power BI", "DAX", "Power Query", "KPI Design", "Data Modeling"],
    github: "https://github.com/MohammedAhmed-01/Hospital-Healthcare-Analytics-Dashboard",
    type: "BI Dashboard",
    year: "2025",
    impact: "Ops + finance KPIs",
  },
  {
    id: "car",
    index: "04",
    title: "Used Car Price Prediction",
    short: "Regression pipeline from raw listings to pricing insight.",
    long: "Built a data pipeline for used car price prediction — cleaned and transformed raw listings data, engineered features from structured datasets, and trained regression models to deliver pricing insights.",
    tags: ["Python", "Pandas", "Scikit-learn", "Data Cleaning", "SQL"],
    github: "https://github.com/MohammedAhmed-01/Used-Car-Price-Prediction-Machine-Learning-Regression-Project",
    type: "ML Pipeline",
    year: "2024",
    impact: "Feature-engineered pricing model",
  },
];

export const EXPERIENCE = [
  {
    role: "Data Engineer Intern",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    where: "Cairo, Egypt",
    period: "Dec 2025 — Present",
    stage: "Production",
    bullets: [
      "Designed and maintained ETL/ELT pipelines to support analytics platforms and enterprise reporting",
      "Cleaned, transformed, and integrated data using Python (Pandas) and advanced SQL",
      "Optimized relational database schemas to improve query performance and data accessibility",
      "Applied best practices in data modeling, pipeline orchestration, and data quality assurance",
    ],
  },
  {
    role: "Data Engineering Intern",
    org: "Coursera — IBM Data Engineering Professional Certificate",
    where: "Online",
    period: "Dec 2025 — Present",
    stage: "Processing",
    bullets: [
      "Completed an industry-aligned data engineering program focused on job-ready skills",
      "Built ETL pipelines using Python and SQL for ingestion, transformation, and loading",
      "Worked with relational and NoSQL databases and modern data warehousing concepts",
      "Implemented batch and streaming pipelines with Spark, Hadoop, Airflow, and Kafka",
    ],
  },
  {
    role: "Business Intelligence Intern",
    org: "Information Technology Institute (ITI)",
    where: "Cairo, Egypt",
    period: "Sep 2025 — Oct 2025",
    stage: "Analytics",
    bullets: [
      "Developed interactive dashboards using Power BI and Tableau to visualize key business KPIs",
      "Wrote optimized SQL queries to support analytical reporting and performance analysis",
      "Performed data validation, reconciliation, and transformation using Power Query, DAX, SSIS, SSRS",
      "Delivered actionable insights to stakeholders through structured BI workflows",
    ],
  },
];

export const CERTS = [
  { title: "IBM Data Engineering Professional Certificate", issuer: "IBM / Coursera", status: "In Progress" as const },
  { title: "Data Engineer Program — DEPI", issuer: "Digital Egypt Pioneers Initiative", status: "In Progress" as const },
  { title: "Business Intelligence Training — ITI", issuer: "Information Technology Institute", status: "Completed" as const },
  { title: "Python for Data Science Pro", issuer: "—", status: "Completed" as const },
  { title: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", status: "Completed" as const },
  { title: "Introduction to SQL", issuer: "DataCamp", status: "Completed" as const },
  { title: "Python Programming Basics", issuer: "MaharaTech", status: "Completed" as const },
  { title: "InnovEgypt Innovation Program", issuer: "InnovEgypt / EgyptInnovate / ITIDA", status: "Completed" as const },
];

export const SERVICES = [
  { cat: "Data Engineering", title: "ETL/ELT Pipelines", desc: "Ingestion, transformation, integration, and workflow automation.", tools: ["Python", "SQL", "Airflow", "Spark", "Kafka"] },
  { cat: "Data Engineering", title: "Database Design & SQL", desc: "Schemas, optimized queries, and performance tuning for analytics.", tools: ["SQL", "PostgreSQL", "MySQL"] },
  { cat: "Business Intelligence", title: "Power BI Dashboards", desc: "DAX, drill-downs, and executive-level visual storytelling.", tools: ["Power BI", "DAX", "Power Query"] },
  { cat: "Business Intelligence", title: "Tableau Dashboards", desc: "Modern Tableau dashboards with clear narrative and interaction.", tools: ["Tableau"] },
  { cat: "Business Intelligence", title: "Excel Dashboards", desc: "Pivot tables, charts, slicers, and dynamic reporting.", tools: ["Excel"] },
  { cat: "Analytics", title: "Data Analysis", desc: "Exploratory analysis, reporting, and business-focused recommendations.", tools: ["Python", "SQL", "Pandas"] },
  { cat: "Analytics", title: "Python Data Cleaning", desc: "Handle missing values, duplicates, and standardization for reliable analysis.", tools: ["Python", "Pandas", "NumPy"] },
  { cat: "Machine Learning", title: "ML Solutions", desc: "Classification & regression, feature engineering, evaluation.", tools: ["Python", "Scikit-learn"] },
];
