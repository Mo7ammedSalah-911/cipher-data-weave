import { motion, type Easing } from "framer-motion";
import {
  Award,
  BookOpen,
  GraduationCap,
  BrainCircuit,
  Database,
  BarChart3,
  Code2,
  Lightbulb,
  Clock,
  Shield,
  Rocket,
  Target,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { RevealOnScroll } from "./ScrollEffects";

interface Certification {
  title: string;
  issuer?: string;
  status: "Completed" | "In Progress";
  description: string;
  technologies?: string[];
  skills?: string[];
  icon: typeof Award;
  accent: "cyan" | "purple" | "blue";
}

const technicalCerts: Certification[] = [
  {
    title: "IBM Data Engineering Professional Certificate",
    issuer: "IBM / Coursera",
    status: "In Progress",
    description:
      "Currently completing a comprehensive data engineering certification program focused on building modern, scalable data systems. The program covers real-world data engineering workflows including data ingestion, ETL/ELT pipeline development, data warehousing, and distributed processing.",
    technologies: ["Python", "SQL", "Apache Spark", "Hadoop", "Airflow", "Kafka", "Relational & NoSQL Databases"],
    icon: Database,
    accent: "cyan",
  },
  {
    title: "Data Engineer Program — DEPI",
    issuer: "Digital Egypt Pioneers Initiative",
    status: "In Progress",
    description:
      "Participating in an intensive data engineering program focused on designing scalable ETL/ELT pipelines and building reliable analytics infrastructures. Hands-on training includes pipeline orchestration, data modeling, and database optimization.",
    technologies: ["Python", "SQL", "Data Modeling", "ETL/ELT Pipelines", "Data Integration"],
    icon: GraduationCap,
    accent: "purple",
  },
  {
    title: "Business Intelligence Training — ITI",
    issuer: "Information Technology Institute (ITI)",
    status: "Completed",
    description:
      "Completed practical training in business intelligence and analytics reporting. Developed interactive dashboards and analytical reports using modern BI tools while working with real-world datasets.",
    technologies: ["Power BI", "Tableau", "SQL", "Power Query", "DAX", "SSIS", "SSRS"],
    icon: BarChart3,
    accent: "blue",
  },
  {
    title: "Python for Data Science Pro",
    status: "Completed",
    description:
      "Developed practical Python skills for data science workflows including data manipulation, exploratory data analysis, and dataset preparation for analytics and machine learning tasks.",
    technologies: ["Python", "Pandas", "NumPy"],
    icon: Code2,
    accent: "cyan",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    status: "Completed",
    description:
      "Studied the core concepts of Artificial Intelligence including machine learning principles, intelligent systems, and the role of AI technologies in modern digital transformation.",
    icon: BrainCircuit,
    accent: "purple",
  },
  {
    title: "Introduction to SQL",
    issuer: "DataCamp",
    status: "Completed",
    description:
      "Developed foundational SQL skills including querying, filtering, joining datasets, and performing data analysis using relational databases.",
    technologies: ["SQL", "Relational Databases"],
    icon: Database,
    accent: "blue",
  },
  {
    title: "Python Programming Basics",
    issuer: "MaharaTech",
    status: "Completed",
    description:
      "Built a strong foundation in Python programming including control structures, functions, logical problem-solving, and basic software development concepts.",
    icon: Code2,
    accent: "cyan",
  },
];

const softSkillsCerts: Certification[] = [
  {
    title: "InnovEgypt Innovation Program",
    issuer: "InnovEgypt / EgyptInnovate / ITIDA",
    status: "Completed",
    description:
      "Participated in an innovation-focused program aimed at solving real-world challenges. Developed the EgyptKar project, a healthcare innovation initiative designed to improve medication safety in pharmacies.",
    skills: ["Innovation", "Problem Solving", "Product Thinking", "Healthcare Technology"],
    icon: Lightbulb,
    accent: "purple",
  },
  {
    title: "Time Management",
    status: "Completed",
    description:
      "Developed strategies for effective task prioritization, productivity optimization, and meeting deadlines in academic and professional environments.",
    icon: Clock,
    accent: "cyan",
  },
  {
    title: "Stress Management",
    status: "Completed",
    description:
      "Learned techniques for maintaining focus, resilience, and productivity in demanding work environments.",
    icon: Shield,
    accent: "blue",
  },
  {
    title: "How to Learn",
    status: "Completed",
    description:
      "Focused on improving learning efficiency, developing structured learning strategies, and accelerating skill acquisition.",
    icon: Target,
    accent: "purple",
  },
  {
    title: "Delivering Quality Work with Agility",
    status: "Completed",
    description:
      "Developed the ability to produce high-quality results while adapting quickly to evolving requirements and dynamic work environments.",
    icon: Rocket,
    accent: "cyan",
  },
];

const easeOut: Easing = [0.0, 0.0, 0.2, 1];

const StatusBadge = ({ status }: { status: "Completed" | "In Progress" }) => {
  const isCompleted = status === "Completed";
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full border"
      style={{
        background: isCompleted ? "hsl(var(--cyan) / 0.1)" : "hsl(var(--purple) / 0.1)",
        borderColor: isCompleted ? "hsl(var(--cyan) / 0.3)" : "hsl(var(--purple) / 0.3)",
        color: isCompleted ? "hsl(var(--cyan))" : "hsl(var(--purple))",
      }}
    >
      {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : <Loader2 className="w-3 h-3 animate-spin" />}
      {status}
    </span>
  );
};

const CertCard = ({ cert }: { cert: Certification }) => {
  const Icon = cert.icon;
  const tags = cert.technologies || cert.skills || [];

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.97 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: easeOut } },
      }}
      whileHover={{ y: -8, boxShadow: `0 0 40px hsl(var(--${cert.accent}) / 0.08)` }}
      className="group glass-card-hover p-5 flex flex-col relative overflow-hidden"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, hsl(var(--${cert.accent}) / 0.5), transparent)` }}
      />
      {/* hover radial glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-xl pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, hsl(var(--${cert.accent}) / 0.05), transparent 50%)` }}
      />

      <div className="relative flex flex-col flex-1">
        {/* icon + status */}
        <div className="flex items-center justify-between mb-3">
          <motion.div
            className="p-2 rounded-xl"
            style={{ background: `hsl(var(--${cert.accent}) / 0.1)`, color: `hsl(var(--${cert.accent}))` }}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-4 h-4" />
          </motion.div>
          <StatusBadge status={cert.status} />
        </div>

        {/* title */}
        <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-foreground mb-1">
          {cert.title}
        </h3>

        {/* issuer */}
        {cert.issuer && (
          <p className="text-xs text-muted-foreground font-mono mb-3" style={{ color: `hsl(var(--${cert.accent}) / 0.7)` }}>
            {cert.issuer}
          </p>
        )}

        {/* description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {cert.description}
        </p>

        {/* tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono text-muted-foreground px-2 py-1 rounded-lg cursor-default border border-border/40 hover:text-foreground transition-colors"
                style={{ background: "hsl(var(--muted) / 0.5)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const CategoryHeader = ({ label }: { label: string }) => (
  <RevealOnScroll>
    <div className="flex items-center gap-3 mb-5">
      <div
        className="h-px flex-1 max-w-[40px]"
        style={{ background: "linear-gradient(90deg, hsl(var(--primary) / 0.5), transparent)" }}
      />
      <span className="text-xs font-mono uppercase tracking-widest text-primary/70">{label}</span>
      <div
        className="h-px flex-1"
        style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.15))" }}
      />
    </div>
  </RevealOnScroll>
);

const CardGrid = ({ items }: { items: Certification[] }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px" }}
    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
  >
    {items.map((cert) => (
      <CertCard key={cert.title} cert={cert} />
    ))}
  </motion.div>
);

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-10" />

      <div className="relative max-w-5xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-4">
            <span className="section-label">06. Certifications</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              Professional <span className="text-gradient">Development</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">
              // credentials.verify_all()
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="text-center text-muted-foreground text-sm md:text-base max-w-2xl mx-auto mb-14 leading-relaxed">
            A curated collection of technical certifications and professional development programs that demonstrate my commitment to continuous learning in data engineering, analytics, and professional skills.
          </p>
        </RevealOnScroll>

        {/* Technical Certifications */}
        <div className="mb-12">
          <CategoryHeader label="Technical Certifications" />
          <CardGrid items={technicalCerts} />
        </div>

        {/* Soft Skills */}
        <div>
          <CategoryHeader label="Soft Skills & Professional Development" />
          <CardGrid items={softSkillsCerts} />
        </div>
      </div>
    </section>
  );
};

export default Certifications;
