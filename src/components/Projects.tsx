import { ExternalLink, Github, Folder } from "lucide-react";
import { motion, type Easing } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Customer Churn Analysis — Telecom Industry",
      description: "Built an end-to-end customer churn analysis pipeline using Python. Performed data cleaning, exploratory data analysis, feature engineering, and statistical validation. Applied hypothesis testing (t-test, Chi-Square, ANOVA) and Principal Component Analysis (PCA). Identified key churn drivers and translated insights into customer retention strategies.",
      tags: ["Python", "Pandas", "Statistical Analysis", "PCA", "EDA"],
      github: "https://github.com/MohammedAhmed-01/Customer-Churn-Analysis-Telecom-Industry"
    },
    {
      title: "Hospital Healthcare Analytics Dashboard",
      description: "Designed a professional Power BI dashboard to analyze hospital operations and financial performance. Developed KPIs for patient flow, appointments, services, and departmental performance. Implemented DAX measures and interactive filters to support operational decision-making.",
      tags: ["Power BI", "DAX", "Healthcare Analytics", "KPI Design"],
      github: "https://github.com/MohammedAhmed-01/Hospital-Healthcare-Analytics-Dashboard"
    },
    {
      title: "Used Car Price Prediction — ML Regression",
      description: "Built a machine learning regression pipeline in Python to predict used car prices. Performed data preprocessing, feature engineering, and exploratory analysis on real-world datasets. Trained and evaluated Linear Regression and Decision Tree models using RMSE and R².",
      tags: ["Python", "Machine Learning", "Scikit-learn", "Regression"],
      github: "https://github.com/MohammedAhmed-01/Used-Car-Price-Prediction-Machine-Learning-Regression-Project"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: easeOut }
    }
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm">03. Projects</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Work</h2>
        </motion.div>
        
        {/* Projects grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <motion.div 
                  className="p-3 rounded-lg bg-primary/10 text-primary"
                  whileHover={{ rotate: 15 }}
                >
                  <Folder className="w-6 h-6" />
                </motion.div>
                <div className="flex gap-3">
                  <motion.a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View on GitHub"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github className="w-5 h-5" />
                  </motion.a>
                  <motion.a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="External link"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
              
              {/* Content */}
              <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <motion.span 
                    key={tag}
                    whileHover={{ scale: 1.1 }}
                    className="text-xs font-mono text-primary/80 bg-primary/5 px-2 py-1 rounded hover:bg-primary/10 transition-colors cursor-default"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* View more link */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a 
            href="https://github.com/MohammedAhmed-01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-mono"
            whileHover={{ x: 5 }}
          >
            View more on GitHub
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
