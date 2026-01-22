import { ExternalLink, Github, Folder } from "lucide-react";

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

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">03. Projects</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Work</h2>
        </div>
        
        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Folder className="w-6 h-6" />
                </div>
                <div className="flex gap-3">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="External link"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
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
                  <span 
                    key={tag}
                    className="text-xs font-mono text-primary/80 bg-primary/5 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* View more link */}
        <div className="text-center mt-12">
          <a 
            href="https://github.com/MohammedAhmed-01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-mono"
          >
            View more on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
