import { Database, Workflow, BarChart3 } from "lucide-react";
import { motion, type Easing } from "framer-motion";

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const easeOut: Easing = [0.0, 0.0, 0.2, 1];
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: easeOut }
    }
  };

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm">01. About</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Who I Am</h2>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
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
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-lg border-glow bg-card mt-8"
            >
              <p className="text-sm text-muted-foreground mb-1">Currently pursuing</p>
              <p className="font-semibold">B.Sc. in Data Science</p>
              <p className="text-sm text-muted-foreground">Helwan National University • Expected Jun 2027</p>
            </motion.div>
          </motion.div>
          
          {/* Highlights */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-4"
          >
            {highlights.map((item) => (
              <motion.div 
                key={item.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
