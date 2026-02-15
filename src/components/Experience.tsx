import { Calendar, MapPin, ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "./ScrollEffects";

const Experience = () => {
  const experiences = [
    {
      title: "Data Engineer Intern",
      company: "Digital Egypt Pioneers Initiative (DEPI)",
      location: "Cairo, Egypt",
      period: "Dec 2025 — Present",
      stage: "Production",
      color: "hsl(190 95% 55%)",
      highlights: [
        "Designed and maintained ETL/ELT pipelines to support analytics platforms and enterprise reporting",
        "Cleaned, transformed, and integrated data using Python (Pandas) and advanced SQL",
        "Optimized relational database schemas to improve query performance and data accessibility",
        "Applied best practices in data modeling, pipeline orchestration, and data quality assurance",
        "Collaborated with engineering and analytics teams to deliver scalable, production-ready data solutions",
      ],
    },
    {
      title: "Data Engineering Intern",
      company: "Coursera — IBM Data Engineering Professional Certificate",
      location: "Online",
      period: "Dec 2025 — Present",
      stage: "Processing",
      color: "hsl(270 80% 65%)",
      highlights: [
        "Completed an industry-aligned data engineering program focused on practical, job-ready skills",
        "Built ETL pipelines using Python and SQL for data ingestion, transformation, and loading",
        "Worked with relational and NoSQL databases and modern data warehousing concepts",
        "Implemented batch and streaming data pipelines using Apache Spark, Hadoop, Airflow, and Kafka",
        "Earned the IBM Data Engineering Professional Certificate",
      ],
    },
    {
      title: "Business Intelligence Intern",
      company: "Information Technology Institute (ITI)",
      location: "Cairo, Egypt",
      period: "Sep 2025 — Oct 2025",
      stage: "Analytics",
      color: "hsl(220 90% 60%)",
      highlights: [
        "Developed interactive dashboards using Power BI and Tableau to visualize key business KPIs",
        "Wrote optimized SQL queries to support analytical reporting and performance analysis",
        "Performed data validation, reconciliation, and transformation using Power Query, DAX, SSIS, and SSRS",
        "Delivered actionable insights to stakeholders through structured BI workflows",
      ],
    },
  ];

  return (
    <section id="experience" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-20" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ background: "hsl(190 95% 55% / 0.04)" }} />

      <div className="relative max-w-4xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <span className="section-label">02. Experience</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              Pipeline <span className="text-gradient">Stages</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">// workflow.execution_history()</p>
          </div>
        </RevealOnScroll>

        <div className="relative">
          {/* Pipeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute left-4 top-0 bottom-0 w-px origin-top"
          >
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(190 95% 55% / 0.4), hsl(270 80% 65% / 0.3), hsl(220 90% 60% / 0.2), transparent)" }} />
            <div className="absolute inset-0 data-flow-vertical" />
          </motion.div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-12">
                {/* Pipeline node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2, type: "spring" }}
                  className="absolute top-6 left-4 -translate-x-1/2 z-10"
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: exp.color, boxShadow: `0 0 16px ${exp.color}66` }} />
                </motion.div>

                <RevealOnScroll direction="left" delay={0.1}>
                  <motion.div
                    whileHover={{ boxShadow: `0 0 40px ${exp.color}10` }}
                    className="glass-card-hover p-5 sm:p-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${exp.color}55, transparent)`, opacity: 0.7 }} />

                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span
                        className="text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-widest border"
                        style={{ color: exp.color, borderColor: `${exp.color}33`, background: `${exp.color}0a` }}
                      >
                        {exp.stage}
                      </span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground/30 hidden sm:block" />
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest hidden sm:inline">
                        stage {index + 1}/{experiences.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: exp.color }} />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: exp.color }} />
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="font-medium mb-4 text-sm sm:text-base" style={{ color: exp.color }}>{exp.company}</p>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex gap-2.5 text-sm text-muted-foreground group/item"
                        >
                          <Zap className="w-3 h-3 mt-1 shrink-0 transition-colors group-hover/item:text-primary" style={{ color: `${exp.color}66` }} />
                          <span className="group-hover/item:text-foreground transition-colors duration-300">{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </RevealOnScroll>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
