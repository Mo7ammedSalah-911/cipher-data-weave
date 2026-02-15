import { motion, type Easing } from "framer-motion";
import { Code2, Database, Cloud, BarChart3, Container, Cpu } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    { title: "Programming", icon: Code2, skills: ["Python", "Pandas", "NumPy", "SQL", "DAX"], accent: "hsl(190 95% 55%)" },
    { title: "Data Engineering", icon: Database, skills: ["ETL/ELT Pipelines", "Data Cleaning", "Pipeline Orchestration", "Data Quality", "Data Modeling"], accent: "hsl(270 80% 65%)" },
    { title: "Big Data", icon: Cpu, skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow"], accent: "hsl(220 90% 60%)" },
    { title: "Cloud Platforms", icon: Cloud, skills: ["AWS", "Azure", "GCP"], accent: "hsl(190 95% 55%)" },
    { title: "BI & Analytics", icon: BarChart3, skills: ["Power BI", "Tableau", "KPI Dashboards", "Data Visualization"], accent: "hsl(270 80% 65%)" },
    { title: "Databases", icon: Database, skills: ["Relational Databases", "Schema Design", "Performance Optimization", "NoSQL"], accent: "hsl(220 90% 60%)" },
    { title: "Tools & DevOps", icon: Container, skills: ["Git", "Docker", "Kubernetes", "Excel", "SSIS", "SSRS"], accent: "hsl(190 95% 55%)" },
  ];

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 circuit-pattern opacity-15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px]" style={{ background: 'hsl(270 80% 65% / 0.04)' }} />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">04. Skills</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
            System <span className="text-gradient">Architecture</span>
          </h2>
          <p className="text-muted-foreground text-sm font-mono mt-3">// stack.list_modules()</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={{ hidden: { opacity: 0, y: 30, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easeOut } } }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card-hover p-6 group relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${category.accent}55, transparent)` }} />
              
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" style={{ background: `radial-gradient(circle at 50% 0%, ${category.accent}08, transparent 70%)` }} />

              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className="p-2.5 rounded-xl transition-all duration-500"
                    style={{ background: `${category.accent}15`, color: category.accent }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <category.icon className="w-4 h-4" />
                  </motion.div>
                  <h3 className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: category.accent }}>{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.08, borderColor: `${category.accent}44` }}
                      className="text-xs text-muted-foreground px-3 py-1.5 rounded-lg hover:text-foreground transition-all duration-300 cursor-default font-mono border border-border/50"
                      style={{ background: 'hsl(230 25% 10% / 0.5)' }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
