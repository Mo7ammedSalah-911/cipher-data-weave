import { motion, type Easing } from "framer-motion";
import { Code2, Database, Cloud, BarChart3, Settings, Cpu, Container } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: Code2,
      skills: ["Python", "Pandas", "NumPy", "SQL", "DAX"],
      color: "from-primary/20 to-primary/5"
    },
    {
      title: "Data Engineering",
      icon: Database,
      skills: ["ETL/ELT Pipelines", "Data Cleaning", "Pipeline Orchestration", "Data Quality", "Data Modeling"],
      color: "from-primary/20 to-primary/5"
    },
    {
      title: "Big Data",
      icon: Cpu,
      skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow"],
      color: "from-primary/20 to-primary/5"
    },
    {
      title: "Cloud Platforms",
      icon: Cloud,
      skills: ["AWS", "Azure", "GCP"],
      color: "from-primary/20 to-primary/5"
    },
    {
      title: "BI & Analytics",
      icon: BarChart3,
      skills: ["Power BI", "Tableau", "KPI Dashboards", "Data Visualization"],
      color: "from-primary/20 to-primary/5"
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["Relational Databases", "Schema Design", "Performance Optimization", "NoSQL"],
      color: "from-primary/20 to-primary/5"
    },
    {
      title: "Tools & DevOps",
      icon: Container,
      skills: ["Git", "Docker", "Kubernetes", "Excel", "SSIS", "SSRS"],
      color: "from-primary/20 to-primary/5"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4, ease: easeOut }
    }
  };

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="absolute inset-0 circuit-pattern opacity-20" />
      
      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">04. Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">System Architecture</h2>
          <p className="text-muted-foreground text-sm font-mono mt-2">// stack.list_modules()</p>
        </motion.div>
        
        {/* Skills grid as architecture modules */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div 
              key={category.title}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="schema-card p-6 hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Module header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <category.icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold font-mono text-primary uppercase tracking-wider">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span 
                    key={skill}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIndex * 0.05 }}
                    whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary) / 0.2)" }}
                    className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-md hover:text-foreground transition-colors cursor-default font-mono border border-transparent hover:border-primary/20"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
