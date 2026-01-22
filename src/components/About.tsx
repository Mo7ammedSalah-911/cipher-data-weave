import { Database, Workflow, BarChart3 } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Database,
      title: "Data Pipelines",
      description: "ETL/ELT design & implementation"
    },
    {
      icon: Workflow,
      title: "Orchestration",
      description: "Airflow, Spark & Kafka"
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Power BI & Tableau dashboards"
    }
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm">01. About</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Who I Am</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a <span className="text-foreground font-medium">Data Engineer</span> with hands-on experience 
              designing and implementing ETL/ELT pipelines, data models, and analytics workflows using 
              <span className="text-primary"> Python</span> and <span className="text-primary">SQL</span>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Trained through the <span className="text-foreground">Digital Egypt Pioneers Initiative (DEPI)</span>, 
              <span className="text-foreground"> Information Technology Institute (ITI)</span>, and the 
              <span className="text-foreground"> IBM Data Engineering Professional Certificate</span>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I focus on building scalable data architectures, ensuring data quality, and 
              delivering business-driven insights that make a real impact.
            </p>
            
            {/* Education badge */}
            <div className="p-4 rounded-lg border-glow bg-card mt-8">
              <p className="text-sm text-muted-foreground mb-1">Currently pursuing</p>
              <p className="font-semibold">B.Sc. in Data Science</p>
              <p className="text-sm text-muted-foreground">Helwan National University • Expected Jun 2027</p>
            </div>
          </div>
          
          {/* Highlights */}
          <div className="grid gap-4">
            {highlights.map((item, index) => (
              <div 
                key={item.title}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
