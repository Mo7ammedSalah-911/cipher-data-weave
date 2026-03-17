import { motion, type Easing } from "framer-motion";
import {
  BarChart3,
  Database,
  Workflow,
  BrainCircuit,
  LineChart,
  Table2,
  LayoutDashboard,
  FileSpreadsheet,
  PieChart,
  Cog,
  SearchCode,
  Presentation,
  ArrowUpRight } from
"lucide-react";
import { RevealOnScroll } from "./ScrollEffects";

interface Service {
  title: string;
  description: string;
  tools: string[];
  icon: typeof BarChart3;
  accent: "cyan" | "purple" | "blue";
  category: string;
}

const services: Service[] = [
{
  category: "Data Analysis & Cleaning",
  title: "Data Analysis",
  description:
  "Transform raw datasets into actionable insights through exploratory analysis, reporting, and business-focused recommendations.",
  tools: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib"],
  icon: BarChart3,
  accent: "cyan"
},
{
  category: "Data Analysis & Cleaning",
  title: "Python Data Cleaning",
  description:
  "Clean messy datasets, handle missing values, remove duplicates, standardize formats, and improve data quality for reliable analysis.",
  tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Plotly", "Seaborn"],
  icon: SearchCode,
  accent: "cyan"
},
{
  category: "Data Analysis & Cleaning",
  title: "Excel Data Cleaning",
  description:
  "Prepare and organize raw Excel data using formulas, formatting, validation, restructuring, and Power Query transformations.",
  tools: ["Excel", "Power Query"],
  icon: FileSpreadsheet,
  accent: "cyan"
},
{
  category: "Data Analysis & Cleaning",
  title: "Power BI Data Cleaning",
  description:
  "Clean and transform datasets in Power BI using Power Query and modern data modeling best practices.",
  tools: ["Power BI", "Power Query", "DAX"],
  icon: Cog,
  accent: "cyan"
},
{
  category: "Dashboards & Business Intelligence",
  title: "Dashboard Development",
  description:
  "Build interactive dashboards to track KPIs, trends, and performance metrics for better decision-making.",
  tools: ["Power BI", "Excel", "Tableau"],
  icon: LayoutDashboard,
  accent: "purple"
},
{
  category: "Dashboards & Business Intelligence",
  title: "Power BI Dashboards",
  description:
  "Design advanced Power BI dashboards with DAX, filters, drill-down features, and executive-level visual storytelling.",
  tools: ["Power BI", "DAX"],
  icon: PieChart,
  accent: "purple"
},
{
  category: "Dashboards & Business Intelligence",
  title: "Excel Dashboards",
  description:
  "Create professional Excel dashboards using pivot tables, charts, slicers, and dynamic reporting elements.",
  tools: ["Excel", "Pivot Tables", "Charts"],
  icon: Table2,
  accent: "purple"
},
{
  category: "Dashboards & Business Intelligence",
  title: "Tableau Dashboards",
  description:
  "Build modern Tableau dashboards with clear storytelling, business insights, and interactive visual analysis.",
  tools: ["Tableau"],
  icon: Presentation,
  accent: "purple"
},
{
  category: "Data Engineering",
  title: "ETL Pipelines",
  description:
  "Develop ETL/ELT pipelines for data ingestion, transformation, integration, and workflow automation.",
  tools: ["Python", "SQL", "Airflow", "Spark", "Kafka"],
  icon: Workflow,
  accent: "blue"
},
{
  category: "Data Engineering",
  title: "Database Design & SQL",
  description:
  "Design relational schemas, write optimized SQL queries, and improve database performance for analytics workflows.",
  tools: ["SQL", "Relational Databases"],
  icon: Database,
  accent: "blue"
},
{
  category: "Machine Learning",
  title: "ML Solutions",
  description:
  "Build predictive models for classification and regression, including feature engineering and model evaluation.",
  tools: ["Python", "Scikit-learn", "Pandas", "NumPy"],
  icon: BrainCircuit,
  accent: "blue"
},
{
  category: "Machine Learning",
  title: "Data Visualization",
  description:
  "Present data clearly through charts, reports, and visual storytelling using BI tools and Python visualizations.",
  tools: ["Power BI", "Tableau", "Matplotlib"],
  icon: LineChart,
  accent: "blue"
}];


const easeOut: Easing = [0.0, 0.0, 0.2, 1];

const categories = [
"Data Analysis & Cleaning",
"Dashboards & Business Intelligence",
"Data Engineering",
"Machine Learning"];


const Services = () => {
  return (
    <section id="services" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-10" />

      <div className="relative max-w-5xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-4">
            <span className="section-label">05. Services</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-2 tracking-tight">
              Data <span className="text-gradient">Solutions</span>
            </h2>
            <p className="text-muted-foreground text-sm font-mono mt-3">
              // services.list_capabilities()
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <p className="text-center text-muted-foreground text-sm md:text-base max-w-2xl mx-auto mb-14 leading-relaxed">
            I provide end-to-end data solutions — from data cleaning and
            transformation to dashboards, analytics, and scalable data
            workflows.
          </p>
        </RevealOnScroll>

        {categories.map((category) => {
          const items = services.filter((s) => s.category === category);
          return (
            <div key={category} className="mb-12 last:mb-0">
              <RevealOnScroll>
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="h-px flex-1 max-w-[40px]"
                    style={{
                      background:
                      "linear-gradient(90deg, hsl(var(--primary) / 0.5), transparent)"
                    }} />
                  
                  <span className="text-xs font-mono uppercase tracking-widest text-primary/70">
                    {category}
                  </span>
                  <div
                    className="h-px flex-1"
                    style={{
                      background:
                      "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.15))"
                    }} />
                  
                </div>
              </RevealOnScroll>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.08 }
                  }
                }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {items.map((service) =>
                <ServiceCard key={service.title} service={service} />
                )}
              </motion.div>
            </div>);

        })}
      </div>
    </section>);

};

const ServiceCard = ({ service }: { service: Service }) => {
  const Icon = service.icon;

  const accentMap = {
    cyan: "hsl(var(--primary))",
    purple: "hsl(270 80% 65%)",
    blue: "hsl(220 80% 60%)",
  };
  const accent = accentMap[service.accent];

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
      }}
      className="group relative rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm p-5 hover:border-primary/40 transition-colors duration-300"
    >
      <div className="flex items-start gap-4">
        <div
          className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg"
          style={{ background: `${accent}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: accent }} />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
            {service.title}
            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {service.tools.map((tool) => (
              <span
                key={tool}
                className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary/60 text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;