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

  return (
    <section id="skills" className="py-24 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">04. Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Technical Expertise</h2>
        </div>
        
        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <h3 className="text-lg font-bold mb-4 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="text-sm text-muted-foreground bg-secondary px-3 py-1.5 rounded-md hover:bg-primary/10 hover:text-foreground transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
