import { motion, type Easing } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["Python", "Pandas", "NumPy", "SQL", "DAX"]
    },
    {
      title: "Data Engineering",
      skills: ["ETL/ELT Pipelines", "Data Cleaning", "Pipeline Orchestration", "Data Quality", "Data Modeling"]
    },
    {
      title: "Big Data",
      skills: ["Apache Spark", "Hadoop", "Kafka", "Airflow"]
    },
    {
      title: "Cloud Platforms",
      skills: ["AWS", "Azure", "GCP"]
    },
    {
      title: "BI & Analytics",
      skills: ["Power BI", "Tableau", "KPI Dashboards", "Data Visualization"]
    },
    {
      title: "Databases",
      skills: ["Relational Databases", "Schema Design", "Performance Optimization", "NoSQL"]
    },
    {
      title: "Tools & DevOps",
      skills: ["Git", "Docker", "Kubernetes", "Excel", "SSIS", "SSRS"]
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
    <section id="skills" className="py-24 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm">04. Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Technical Expertise</h2>
        </motion.div>
        
        {/* Skills grid */}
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
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <h3 className="text-lg font-bold mb-4 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span 
                    key={skill}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIndex * 0.05 }}
                    whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary) / 0.2)" }}
                    className="text-sm text-muted-foreground bg-secondary px-3 py-1.5 rounded-md hover:text-foreground transition-colors cursor-default"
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
