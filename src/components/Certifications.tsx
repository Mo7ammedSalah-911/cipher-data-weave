import { motion } from "framer-motion";
import { Section, SectionHeading, Reveal } from "./Editorial";

type Credential = {
  num: string;
  title: string;
  issuer: string;
  period: string;
  status: "Completed" | "In Progress";
  description: string;
  tags?: string[];
};

const technical: Credential[] = [
  {
    num: "01",
    title: "Huawei Big Data Associate (H13-711)",
    issuer: "Egyptian Talents Academy (ETA) — NTI & Huawei Egypt",
    period: "2026",
    status: "In Progress",
    description:
      "Distributed storage, batch and stream processing, NoSQL databases, and large-scale data architecture on the Huawei big data stack.",
    tags: ["Hadoop", "HDFS", "MapReduce", "YARN", "Hive", "HBase", "Spark", "Flink", "Kafka", "Flume", "Elasticsearch", "ZooKeeper"],
  },
  {
    num: "02",
    title: "Advanced Data Analytics — Summer Training",
    issuer: "MCIT Initiative — NTI & ITIDA",
    period: "Jul — Aug 2026",
    status: "Completed",
    description:
      "Statistical analysis, regression, time-series forecasting, clustering, and NLP applied to real-world case studies with dashboard delivery.",
    tags: ["Python", "R", "Power BI", "Tableau", "Excel", "Forecasting", "NLP"],
  },
  {
    num: "03",
    title: "Data Engineering Track",
    issuer: "Digital Egypt Pioneers Initiative (DEPI)",
    period: "Dec 2025 — Jul 2026",
    status: "In Progress",
    description:
      "ETL/ELT pipeline design, relational schema optimization, data modeling, and orchestration best practices at scale.",
    tags: ["Python", "Pandas", "Advanced SQL", "Data Modeling", "Orchestration"],
  },
  {
    num: "04",
    title: "IBM Data Engineering Professional Certificate",
    issuer: "Coursera — IBM",
    period: "Dec 2025 — Present",
    status: "In Progress",
    description:
      "Production-grade ETL pipelines, relational and NoSQL systems, warehousing, and batch/streaming architectures.",
    tags: ["Python", "SQL", "Spark", "Hadoop", "Airflow", "Kafka"],
  },
  {
    num: "05",
    title: "Business Intelligence — Summer Training",
    issuer: "Information Technology Institute (ITI)",
    period: "Sep — Oct 2025",
    status: "Completed",
    description:
      "Dashboard development and data validation workflows across the Microsoft BI stack and Tableau.",
    tags: ["Power BI", "Tableau", "Power Query", "DAX", "SSIS", "SSRS"],
  },
  {
    num: "06",
    title: "Foundational Data & Programming",
    issuer: "DataCamp · MaharaTech · IBM SkillsBuild",
    period: "2024 — 2025",
    status: "Completed",
    description:
      "SQL querying and joins, Python programming fundamentals, data science workflows, and AI fundamentals.",
    tags: ["SQL", "Python", "Pandas", "NumPy", "AI Fundamentals"],
  },
];

const professional: Credential[] = [
  {
    num: "07",
    title: "InnovEgypt Innovation Program",
    issuer: "InnovEgypt / EgyptInnovate / ITIDA",
    period: "2025",
    status: "Completed",
    description:
      "Built EgyptKar, a healthcare innovation initiative improving medication safety in pharmacies.",
    tags: ["Innovation", "Product Thinking", "Healthcare Tech"],
  },
  {
    num: "08",
    title: "Professional Effectiveness",
    issuer: "Self-directed programs",
    period: "2024 — 2025",
    status: "Completed",
    description:
      "Time and stress management, structured learning strategies, and delivering quality work with agility.",
    tags: ["Time Management", "Resilience", "Agility"],
  },
];

const Row = ({ cred, i }: { cred: Credential; i: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
    className="group rule-b py-8 grid lg:grid-cols-12 gap-y-4 lg:gap-x-12 transition-colors hover:bg-surface/60"
  >
    <div className="lg:col-span-4">
      <div className="flex items-baseline gap-4">
        <span className="index-num">{cred.num}</span>
        <span className="label">{cred.period}</span>
      </div>
      <div className="mt-3 inline-flex items-center gap-2">
        <span
          className={`w-1.5 h-1.5 ${cred.status === "Completed" ? "bg-primary" : "bg-muted-foreground animate-pulse"}`}
        />
        <span className="label">{cred.status}</span>
      </div>
    </div>

    <div className="lg:col-span-8">
      <h3 className="font-serif text-2xl sm:text-3xl leading-tight transition-colors group-hover:text-primary">
        {cred.title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">{cred.issuer}</p>
      <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground max-w-[62ch] text-pretty">
        {cred.description}
      </p>
      {cred.tags && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {cred.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  </motion.article>
);

const Certifications = () => (
  <Section id="certifications">
    <SectionHeading
      num="06"
      label="Certifications"
      note={`${technical.length + professional.length} credentials`}
      title={
        <>
          Verified <span className="italic-accent">credentials</span>
        </>
      }
    />

    <Reveal>
      <div className="label pb-3 rule-b">Technical</div>
    </Reveal>
    <div>
      {technical.map((c, i) => (
        <Row key={c.num} cred={c} i={i} />
      ))}
    </div>

    <Reveal>
      <div className="label pt-12 pb-3 rule-b">Professional development</div>
    </Reveal>
    <div>
      {professional.map((c, i) => (
        <Row key={c.num} cred={c} i={i} />
      ))}
    </div>
  </Section>
);

export default Certifications;
