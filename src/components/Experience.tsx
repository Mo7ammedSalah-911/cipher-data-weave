import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [
    {
      title: "Data Engineer Intern",
      company: "Digital Egypt Pioneers Initiative (DEPI)",
      location: "Cairo, Egypt",
      period: "Dec 2025 -- Present",
      stage: "Production",
      highlights: [
        "Designed and maintained ETL/ELT pipelines to support analytics platforms and enterprise reporting",
        "Cleaned, transformed, and integrated data using Python (Pandas) and advanced SQL",
        "Optimized relational database schemas to improve query performance and data accessibility",
        "Applied best practices in data modeling, pipeline orchestration, and data quality assurance",
        "Collaborated with engineering and analytics teams to deliver scalable, production-ready data solutions"
      ]
    },
    {
      title: "Data Engineering Intern",
      company: "Coursera — IBM Data Engineering Professional Certificate",
      location: "Online",
      period: "Dec 2025 -- Present",
      stage: "Processing",
      highlights: [
        "Completed an industry-aligned data engineering program focused on practical, job-ready skills",
        "Built ETL pipelines using Python and SQL for data ingestion, transformation, and loading",
        "Worked with relational and NoSQL databases and modern data warehousing concepts",
        "Implemented batch and streaming data pipelines using Apache Spark, Hadoop, Airflow, and Kafka",
        "Earned the IBM Data Engineering Professional Certificate"
      ]
    },
    {
      title: "Business Intelligence Intern",
      company: "Information Technology Institute (ITI)",
      location: "Cairo, Egypt",
      period: "Sep 2025 -- Oct 2025",
      stage: "Analytics",
      highlights: [
        "Developed interactive dashboards using Power BI and Tableau to visualize key business KPIs",
        "Wrote optimized SQL queries to support analytical reporting and performance analysis",
        "Performed data validation, reconciliation, and transformation using Power Query, DAX, SSIS, and SSRS",
        "Delivered actionable insights to stakeholders through structured BI workflows"
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="absolute inset-0 data-dots-pattern opacity-40" />
      
      <div className="relative max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">02. Experience</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Pipeline Stages</h2>
          <p className="text-muted-foreground text-sm font-mono mt-2">// workflow.execution_history()</p>
        </motion.div>
        
        {/* Pipeline timeline */}
        <div className="relative">
          {/* Pipeline line */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px origin-top md:-translate-x-px"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
            <div className="absolute inset-0 data-flow-vertical" />
          </motion.div>
          
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-16 ${
                index % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'
              }`}
            >
              {/* Pipeline node */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                className="absolute top-0 left-6 md:left-1/2 md:-translate-x-1/2 -translate-x-1/2"
              >
                <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_12px_hsl(190_95%_55%/0.6)]" />
                <div className="absolute inset-0 w-4 h-4 rounded-full bg-primary/30 animate-ping" />
              </motion.div>
              
              {/* Content card */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="ml-14 md:ml-0 schema-card p-6 hover:border-primary/30 transition-all duration-300"
              >
                {/* Stage tag */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-wider border border-primary/20">
                    {exp.stage}
                  </span>
                  <ArrowRight className="w-3 h-3 text-primary/40" />
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                    stage {index + 1}/{experiences.length}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    {exp.location}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                <p className="text-primary font-medium mb-4">{exp.company}</p>
                
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <motion.li 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <span className="text-primary mt-1">▸</span>
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
