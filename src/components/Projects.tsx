import { useState } from "react";
import { ArrowUpRight, X, Github } from "lucide-react";
import { motion, AnimatePresence, type Easing } from "framer-motion";
import { Section, SectionHeading, Reveal } from "./Editorial";
import ProjectFigure, { projectFigures } from "./ProjectFigure";

type Project = {
  num: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  type: string;
  hasDetails?: boolean;
};

const projects: Project[] = [
  {
    num: "01",
    title: "TelcoPulse — On-Premises Distributed Telecom Analytics",
    description:
      "Built a distributed telecom analytics platform on six physical laptops connected over a local network. The project curates 31.9 million records with PySpark and RustFS, and streams simulated telecom events through Kafka for rule-based anomaly monitoring across LTE/NR infrastructure.",
    tags: ["Apache Spark", "PySpark", "RustFS", "Kafka", "ClickHouse", "Docker", "Parquet", "On-premises"],
    github: "https://github.com/Mo7ammedSalah-911/Telco_Pulse_V1",
    type: "Distributed Analytics",
    hasDetails: true,
  },
  {
    num: "02",
    title: "US Stocks Big Data Platform (20 GB)",
    description:
      "Built an end-to-end US Stocks Big Data Platform connecting event streaming, distributed processing, a MinIO Parquet data lake, SparkSQL analytics, a PostgreSQL serving layer, Power BI dashboards, Airflow orchestration, ML forward-return modeling, and a RAG/GenAI layer — all running in a Dockerized multi-service environment.",
    tags: ["Kafka", "Spark", "MinIO", "PostgreSQL", "Airflow", "Power BI", "ML", "GenAI"],
    github: "https://github.com/Mo7ammedSalah-911/Real-Time_US-Stocks_Data_Pipeline",
    type: "Big Data Platform",
    hasDetails: true,
  },
  {
    num: "03",
    title: "DataDose — Clinical Decision Intelligence Platform",
    description:
      "Built a real-time prescription analytics pipeline with Kafka, PySpark on Databricks, and Snowflake. Designed a dimensional warehouse with SCD Type 2, patient tokenization, and Neo4j clinical knowledge integration, surfaced through Power BI dashboards tracking drug interactions, prescription trends, and operational KPIs.",
    tags: ["Kafka", "PySpark", "Databricks", "Snowflake", "Neo4j", "Power BI", "SCD Type 2"],
    github: "https://datadoseinfo.lovable.app/",
    type: "Streaming Platform",
    hasDetails: true,
  },
  {
    num: "04",
    title: "Egypt Real Estate 2026 — End-to-End Analytics",
    description:
      "Analyzed 39,713 property listings end to end — engineered price per sqm, amenity count, and furnishing indicators, trained Random Forest, XGBoost, and Logistic Regression pipelines, applied TF-IDF, LDA, and sentiment analysis to listing text, and modeled a star-schema Power BI dataset with DAX time intelligence plus Tableau geospatial and rental-yield views.",
    tags: ["Python", "SQL", "Power BI", "Tableau", "XGBoost", "NLP", "Star Schema"],
    github: "https://github.com/Mo7ammedSalah-911/Egypt_Real_Estate_Data_Analysis_2026/tree/main",
    type: "Analytics + ML",
    hasDetails: true,
  },
  {
    num: "05",
    title: "Global COVID-19 Pandemic Analysis — ViraLens",
    description:
      "Built an end-to-end COVID-19 analytics pipeline on 395K+ rows from Our World in Data — context-aware missing-value handling, per-capita and rate feature engineering, four analysis notebooks, and a modular Plotly Dash dashboard covering 13 chart types with 8+ interactive components, plus Power BI and Streamlit variants.",
    tags: ["Python", "Pandas", "Plotly Dash", "Power BI", "Streamlit", "Time Series", "Feature Engineering"],
    github: "https://github.com/Mo7ammedSalah-911/Global-COVID-19-Pandemic-Analysis",
    type: "Data Analytics",
    hasDetails: true,
  },
  {
    num: "06",
    title: "Egypt Used Car Market — End-to-End Analytics",
    description:
      "Built an end-to-end market intelligence pipeline on 15,850 Egyptian used-car listings across 27 governorates and 45+ brands — scraped, cleaned to zero nulls, engineered into warehouse-ready data, loaded into Snowflake, and surfaced through SQL analytics, a Power BI dashboard, and a deployed Streamlit app covering pricing, geographic, inventory, and consumer-market insights.",
    tags: ["Python", "Pandas", "SQL", "Snowflake", "Power BI", "Streamlit", "ETL"],
    github: "https://github.com/Mo7ammedSalah-911/Used_Car_Egypt_ODC",
    type: "Market Intelligence",
    hasDetails: true,
  },
  {
    num: "07",
    title: "Customer Churn Analysis — Telecom Industry",
    description:
      "Built a complete data pipeline for telecom churn analysis — ingested raw customer data, cleaned and transformed it using Python & Pandas, engineered predictive features, and delivered statistical insights to identify key churn drivers.",
    tags: ["Python", "Pandas", "Scikit-learn", "ETL", "EDA"],
    github: "https://github.com/Mo7ammedSalah-911/Customer-Churn-Analysis-Telecom-Industry",
    type: "ETL Pipeline",
  },
  {
    num: "08",
    title: "Hospital Healthcare Analytics Dashboard",
    description:
      "Designed an interactive Power BI dashboard analyzing hospital operations and financials. Transformed raw healthcare data using Power Query, built DAX measures for KPIs, and delivered actionable insights on patient flow and departmental performance.",
    tags: ["Power BI", "DAX", "Power Query", "KPI Design", "Data Modeling"],
    github: "https://github.com/Mo7ammedSalah-911/Hospital-Healthcare-Analytics-Dashboard",
    type: "BI Dashboard",
  },
  {
    num: "09",
    title: "Used Car Price Prediction — ML Regression",
    description:
      "Built a data pipeline for used car price prediction — cleaned and transformed raw listings data, engineered features from structured datasets, and trained regression models to deliver pricing insights.",
    tags: ["Python", "Pandas", "Scikit-learn", "Data Cleaning", "SQL"],
    github: "https://github.com/Mo7ammedSalah-911/Used-Car-Price-Prediction-Machine-Learning-Regression-Project",
    type: "ML Pipeline",
  },
];

const viralensPipeline = [
  "Raw Data — 395K+ rows",
  "Data Cleaning & Validation",
  "Context-Aware Missing Values",
  "Feature Engineering",
  "Relationship & Time-Series Analysis",
  "Distribution & Comparison",
  "Plotly Dash Dashboard",
  "Insight Generation",
];

const viralensNotebooks = [
  {
    name: "01_DataCleaning",
    goal: "Load the raw OWID dataset, profile missing values, apply context-aware cleaning and validate integrity.",
    output: "owid_covid_cleaned.csv",
  },
  {
    name: "02_FeatureEngineering",
    goal: "Derive per-capita metrics, case fatality and vaccination rates, continent aggregations and correlation matrices.",
    output: "final_dataset.csv",
  },
  {
    name: "03_RelationshipAnalysis",
    goal: "Correlate GDP, cases and deaths, decompose global trends and identify pandemic waves and turning points.",
    output: "Scatter, heatmap & moving-average charts",
  },
  {
    name: "04_DistributionComparison",
    goal: "Compare continents statistically, analyse distribution shape and isolate outliers with the IQR method.",
    output: "Box, violin & summary statistics",
  },
];

const viralensCharts = [
  { section: "Overview", charts: ["Column chart — top countries by metric", "Bar chart — horizontal readability variant"] },
  {
    section: "Comparisons",
    charts: ["Stacked column — composition by continent", "Stacked bar — horizontal variant", "Clustered column — side-by-side metrics", "Clustered bar — horizontal metrics"],
  },
  { section: "Relationships", charts: ["Scatter — dynamic axis selection", "Bubble — GDP vs cases sized by population"] },
  { section: "Distributions", charts: ["Histogram — customizable bins", "Box — quartiles & outliers by continent", "Violin — distribution shape with box overlay"] },
  { section: "Trends", charts: ["Line — time series with 7-day moving average", "Area — cumulative time series"] },
];

const viralensControls = [
  ["Continent filter", "Multi-select across 1–6 continents"],
  ["Metric selector", "Switch between 8 core metrics"],
  ["Top-N slider", "Show top 5–50 countries"],
  ["View type", "Absolute / per-million / percentage"],
  ["Scatter axes", "Dual dropdowns for dynamic X/Y"],
  ["Data search", "Real-time table filtering"],
  ["CSV export", "Download the filtered slice"],
  ["Data loader", "Point the app at a custom CSV"],
];

const viralensKpis = [
  "Countries loaded",
  "Total confirmed cases",
  "Total deaths",
  "Total vaccinations",
  "Case fatality rate %",
  "Average vaccination rate %",
];

const viralensInsights = [
  "High testing capacity inflates reported cases — it does not imply worse conditions",
  "Raw counts mislead without per-capita normalization across populations",
  "Vaccination reduced severity and mortality more than it reduced spread",
  "Reporting inconsistency between countries limits naive global comparison",
  "Alpha, Delta and Omicron waves are clearly separable in smoothed time series",
];

const viralensPitfalls = [
  ["Blindly filling missing values", "Context-aware strategy per column and country"],
  ["Creating artificial data", "Kept NaN where data was genuinely unavailable"],
  ["Ignoring data context", "Applied country-level reporting awareness"],
  ["Misleading visualizations", "Normalized metrics before any comparison"],
];


const datadosePipeline = [
  "Raw CSV Ingestion",
  "Pandas Cleaning (5 notebooks)",
  "Kafka Event Streaming",
  "Databricks PySpark Enrichment",
  "Snowflake Star Schema",
];

const datadoseCapabilities = [
  {
    title: "Real-Time DDI Scanning",
    description:
      "N-degree polypharmacy scanner checking all pairwise INTERACTS_WITH relationships among a patient's drug list, sorted by severity in milliseconds via Neo4j Cypher traversal.",
  },
  {
    title: "GraphRAG Intelligence",
    description:
      "Hybrid chatbot routing clinician queries through Neo4j first for deterministic graph retrieval, then falling back to LLaMA-3 synthesis grounded in verified pharmaceutical knowledge.",
  },
  {
    title: "Smart Safe Alternatives",
    description:
      "Cypher-powered alternative drug finder traversing the graph to surface safe substitutes given a drug to replace, disease to treat, and symptoms to avoid.",
  },
  {
    title: "Prescription OCR",
    description:
      "Vision LLM (LLaMA 3.2 11B) extracts drug names from uploaded prescription images, bridging handwritten or printed prescriptions into the digital safety pipeline.",
  },
  {
    title: "Reverse Symptom Tracer",
    description:
      "Multilingual symptom-to-drug tracer with English + Arabic synonym expansion, tracing a reported adverse symptom back to the most likely suspect medication.",
  },
  {
    title: "Visual Prescription Map",
    description:
      "React Flow canvas rendering a patient's drug list as an interactive knowledge graph — visualizing DDI edges, treated diseases, and caused symptoms.",
  },
];

const datadoseStack = [
  "Next.js 15",
  "FastAPI",
  "Neo4j AuraDB",
  "Apache Kafka",
  "Databricks",
  "PySpark",
  "Snowflake",
  "Power BI",
  "Docker",
  "Apache Airflow",
  "Groq",
  "LLaMA 3",
];

const datadoseGraph = [
  { node: "Drug", props: "name, activeIngredient, tradeNames", count: "Hundreds" },
  { node: "Disease / Condition", props: "name, icdCode", count: "Hundreds" },
  { node: "Symptom", props: "name, arabicName (synonyms)", count: "Hundreds" },
  { node: "Total Nodes", props: "All nodes combined", count: "3,656+" },
];

const datadoseAnalytics = [
  { name: "Home", items: ["Executive cover", "Project identity", "Navigation hub"] },
  { name: "Overview", items: ["Population-level prescription summary", "Prescription volume trends", "Facility breakdown"] },
  { name: "Clinical Insights", items: ["Drug interaction patterns", "Severity distribution", "Temporal trend analysis"] },
  { name: "Risk Analysis", items: ["Risk scoring distribution", "High-risk alerts", "Safety burden metrics"] },
];

const egyptPipeline = [
  "Raw CSV Ingestion",
  "Cleaning & Feature Engineering",
  "Exploratory Data Analysis",
  "NLP on Descriptions",
  "Outlier Detection & ML",
  "Star-Schema Modeling",
  "Power BI Executive Suite",
  "Tableau Exploratory Dashboards",
];

const egyptNotebooks = [
  {
    name: "01_cleaning",
    goal: "Produce the single source of truth consumed by both dashboards — null audit, type coercion, area validation, amenities parsing, deduplication, and engineered features.",
    output: "egypt_re_clean.csv + egypt_re_amenities_binary.csv",
  },
  {
    name: "02_eda",
    goal: "Full visual EDA across univariate, bivariate, multivariate, temporal, and geographic dimensions with titled, axis-labelled charts.",
    output: "eda_outputs/*.png + eda_summary_stats.csv",
  },
  {
    name: "03_outlier_ml",
    goal: "Z-score & IQR outlier detection, Pearson vs Spearman correlation, VIF check, and six ML models for price regression and Buy/Rent classification.",
    output: "egypt_re_no_outliers.csv + egypt_re_predictions.csv + feature_importance.csv",
  },
  {
    name: "04_nlp",
    goal: "Language detection, English NLP pipeline, LDA topic modeling, and TextBlob/VADER sentiment analysis correlated with price per sqm.",
    output: "egypt_re_nlp.csv",
  },
];

const egyptEngineeredColumns = [
  { column: "price_per_sqm", formula: "price_egp / area_value", purpose: "Normalizes price across property sizes" },
  { column: "bedroom_bathroom_ratio", formula: "bedrooms / bathrooms", purpose: "Layout efficiency signal" },
  { column: "days_since_listed", formula: "scraped_at − listed_date", purpose: "Listing freshness" },
  { column: "is_furnished_binary", formula: "1 if Furnished else 0", purpose: "ML-ready flag" },
  { column: "amenity_count", formula: "count of amenities per listing", purpose: "Feature richness proxy" },
  { column: "listing_age_days", formula: "age at scrape time", purpose: "Staleness detection" },
];

const egyptMLModels = [
  { target: "Price Regression", split: "Buy & Rent trained separately", models: ["Linear Regression", "Random Forest Regressor", "XGBoost Regressor"], metrics: "MAE · RMSE · R²" },
  { target: "Offering Type Classification", split: "Buy vs Rent", models: ["Logistic Regression", "Random Forest Classifier", "XGBoost Classifier"], metrics: "Accuracy · F1 · ROC-AUC" },
];

const egyptNLPStages = [
  { stage: "Language detection", detail: "langdetect splits English / Arabic subsets" },
  { stage: "English pipeline", detail: "lowercase → punctuation strip → stopwords → lemmatize → TF-IDF" },
  { stage: "Topic modeling", detail: "LDA with 5 topics, manually labelled, distribution by city" },
  { stage: "Sentiment analysis", detail: "TextBlob/VADER scores correlated with price_per_sqm" },
];

const egyptPowerBIPages = [
  { name: "Market Overview", visuals: "KPI cards, offering-type donut, city × property-type stacked bar, price-band histogram" },
  { name: "Location Intelligence", visuals: "District map, drill-down matrix, Top-10 towns, avg price/sqm ranking" },
  { name: "Specs & Pricing", visuals: "Price/sqm by bedroom & bathroom, furnished boxplot, area-vs-price scatter, amenity ranking" },
  { name: "Temporal Trends", visuals: "Monthly volume line, median price by month, day-of-week bar, seasonality heatmap" },
];

const egyptTableauDashboards = [
  { name: "Geospatial Explorer", visuals: "Dark point map, price-density hexbins, Top-30 towns by avg price/sqm" },
  { name: "Yield & Category Analysis", visuals: "Rental-yield bubble map, property-type bars, Buy-vs-Rent dual-axis, furnished mix" },
  { name: "Temporal Momentum", visuals: "Month × Day heatmap, quarterly dual-axis, city price trajectories, listing-age bands" },
];

const egyptDesignDecisions = [
  ["Why keep ML & NLP out of dashboards?", "Dashboards consume only clean, factual data so they stay fast, deterministic, and executive-friendly."],
  ["Why IQR per offering type?", "Buy and Rent occupy different scales; pooling would flag normal rents as outliers against the Buy distribution."],
  ["Why keep both Pearson and Spearman?", "Price data is right-skewed; Spearman captures monotonic relationships Pearson misses."],
  ["Why merge outlier detection and ML?", "Outlier removal directly produces the clean set that feeds the models, making the flow explicit."],
];

const egyptDeliverables = [
  { name: "Insights Report", purpose: "Deep-dive analysis, key findings & statistical summaries", url: "https://canva.link/ah03f776qwz47o5" },
  { name: "Stakeholder Presentation", purpose: "Executive summary, visual story & strategic recommendations", url: "https://canva.link/ujbd6b672xa0vld" },
  { name: "Business Impact & Design", purpose: "ROI analysis, design rationale & decision-making framework", url: "https://canva.link/uxlbr3x6yun8vc2" },
];

const carPipeline = [
  "Python Scraper — Scraper.py",
  "Raw Listings Data",
  "Cleaning & Feature Engineering",
  "cars_clean.csv — 15,850 × 14 · 0 nulls",
  "Snowflake Data Warehouse",
  "SQL Analytics — snowflake_cars.sql",
  "Power BI Dashboard + Streamlit App",
  "Business Insights",
];

const carDeliverables = [
  { name: "Live Streamlit App", purpose: "Interactive market exploration deployed on Streamlit Cloud", url: "https://caregyptodc011.streamlit.app/" },
  { name: "Data Dictionary", purpose: "Column-level business definitions, value enumerations & data quality notes", url: "https://canva.link/pmkjb510qfsnok8" },
  { name: "Insights Report", purpose: "Business insights & recommendations with supporting data", url: "https://canva.link/4i9k2qa14t69yl6" },
  { name: "Presentation Deck", purpose: "Executive summary, visual story & strategic framing", url: "https://canva.link/dijnp928uixd8v8" },
];

const carMarketProfile = [
  {
    title: "Geographic concentration",
    items: [
      "Cairo dominates — over 50% of total listing volume",
      "Alexandria & Giza form a secondary cluster of significant activity",
      "Upper Egypt governorates show sparse listings — expansion headroom",
    ],
  },
  {
    title: "Brand landscape",
    items: [
      "Toyota leads with the highest volume and resale demand",
      "Hyundai and Kia rank second and third in the value segment",
      "German luxury brands command premium pricing at small volumes",
      "Chinese brands (Chery, MG, BYD) emerging on pricing and EV awareness",
    ],
  },
  {
    title: "Year & age distribution",
    items: [
      "2015–2022 model years dominate — a strong mid-age segment",
      "Vehicles older than 10 years form a long tail with depressed prices",
      "2020+ vehicles carry the highest asking prices with slower days-to-sell",
    ],
  },
  {
    title: "Transmission & fuel trends",
    items: [
      "Automatic transmission is now the majority across all price segments",
      "Petrol remains dominant — over 85% of listings",
      "Hybrid and EV listings are growing but remain under 5%",
    ],
  },
];

const carInsights = [
  ["Cairo's Market Monopoly Creates Regional Arbitrage", "Prices in secondary governorates (Assiut, Sohag, Minya) run 15–25% lower for comparable vehicles — an exploitable cross-regional differential for dealers."],
  ["Toyota Commands Unmatched Resale Premium", "Toyota vehicles depreciate at roughly half the rate of competing brands across equivalent age and mileage bands."],
  ["The 3–7 Year Sweet Spot", "Vehicles aged 3–7 years show the optimal price-to-depreciation ratio — below 3 years pricing nears new-car cost, above 7 years demand and predictability deteriorate."],
  ["Automatic Transmission Premium Is Narrowing", "The historical 20%+ premium has narrowed to under 10% in the 2019–2022 cohort as automatic becomes the baseline expectation."],
  ["Mileage Is the Strongest Depreciation Driver", "Above 120,000 km every brand and segment shows accelerated price collapse; the 80K–120K band holds the most negotiation-ready inventory."],
  ["EV / Hybrid Listings Signal Emerging Demand", "EV and hybrid listings grew 42% YoY with faster average days-to-sell than petrol equivalents — a leading indicator of accelerating demand."],
  ["SUVs Outperform Sedans in Price Retention", "SUVs retain value 12–18% better than sedans at comparable age and brand, most pronounced in Cairo and Alexandria."],
  ["Chinese Brand Penetration Is Accelerating", "Chery, MG and BYD grew from under 2% to over 7% of listings in three years, undercutting Japanese and Korean rivals in the EGP 200K–400K band."],
];

const carSchema = [
  ["brand", "VARCHAR", "Vehicle manufacturer — Toyota, Hyundai, BMW, …"],
  ["model", "VARCHAR", "Specific model name — Corolla, Elantra, X5, …"],
  ["year", "INTEGER", "Model year"],
  ["price", "FLOAT", "Asking price in EGP"],
  ["mileage", "FLOAT", "Odometer reading in kilometres"],
  ["transmission", "VARCHAR", "Automatic / Manual"],
  ["fuel_type", "VARCHAR", "Petrol / Diesel / Hybrid / Electric"],
  ["body_type", "VARCHAR", "Sedan, SUV, Hatchback, Pickup, Van, …"],
  ["color", "VARCHAR", "Exterior color"],
  ["governorate", "VARCHAR", "Egyptian governorate — 27 values"],
  ["condition", "VARCHAR", "Used / Excellent / Very Good / Good"],
  ["seller_type", "VARCHAR", "Individual / Dealer"],
  ["age", "INTEGER", "Derived — current year minus model year"],
  ["price_per_km", "FLOAT", "Derived — price divided by mileage"],
];

const carRecommendations = [
  {
    group: "For Dealers & Inventory Managers",
    items: [
      "Source from secondary governorates — 15–25% arbitrage margins vs Cairo pricing",
      "Prioritize 3–7 year Toyota stock — highest volume, fastest turnover",
      "Phase out manual inventory below EGP 300K — automatic is the baseline expectation",
      "Build EV expertise now — listings and demand are growing 42% YoY",
    ],
  },
  {
    group: "For Platforms & Marketplaces",
    items: [
      "Build a governorate-aware regional pricing engine to close information asymmetry",
      "Surface mileage-band price signals — >120K km depreciation warnings at listing view",
      "Create a Chinese brand content hub — Chery / MG / BYD buyers are underserved",
    ],
  },
  {
    group: "For Investors & Analysts",
    items: [
      "Track EV infrastructure readiness — charging infrastructure is the gating factor for discontinuous listing growth",
    ],
  },
];

const usStocksStack = [
  "Apache Kafka",
  "Apache Spark",
  "Spark Structured Streaming",
  "MinIO",
  "SparkSQL",
  "PostgreSQL",
  "Power BI",
  "Apache Airflow",
  "Docker",
  "Python",
  "ML / XGBoost",
  "RAG + GenAI",
];

const usStocksPipeline = [
  "Kaggle — historical US stock data ingestion",
  "Kafka 3-broker KRaft cluster",
  "Spark Structured Streaming",
  "MinIO Parquet data lake",
  "SparkSQL distributed analytics",
  "PostgreSQL analytical serving layer",
  "Power BI dashboards & insights",
  "Airflow orchestration + ML + RAG + Docker",
];

const usStocksArchitecture = [
  { layer: "Data Source", detail: "Kaggle — Historical US Stock Data" },
  { layer: "Event Streaming", detail: "Apache Kafka 3-broker KRaft cluster" },
  { layer: "Distributed Processing", detail: "Apache Spark Structured Streaming" },
  { layer: "Data Storage", detail: "MinIO Parquet data lake" },
  { layer: "Analytics", detail: "SparkSQL distributed analytics" },
  { layer: "Data Serving", detail: "PostgreSQL analytical serving layer" },
  { layer: "Business Intelligence", detail: "Power BI dashboards & insights" },
];

const usStocksSupporting = [
  { layer: "Orchestration", detail: "Apache Airflow — pipeline scheduling & monitoring" },
  { layer: "Machine Learning", detail: "5-day forward-return modeling" },
  { layer: "GenAI", detail: "RAG + GenAI layer for natural-language data exploration" },
  { layer: "Containerization", detail: "Docker multi-service environment" },
];

const usStocksScale = [
  ["Total data volume", "~20 GB"],
  ["Stock data files", "6,000+"],
  ["Ticker universe", "6,600+"],
  ["Kafka cluster", "3-broker KRaft"],
  ["Processing mode", "Streaming + distributed analytics"],
];

const usStocksLearnings = [
  "End-to-end data platforms are defined by integration, not by any single tool in isolation",
  "Storage format (Parquet) and the serving layer (PostgreSQL) directly shape dashboard performance",
  "Orchestration and containerization keep complex, multi-service pipelines reproducible",
  "ML and GenAI layers are only trustworthy when they read from clean, well-modeled data",
];

const easeOut: Easing = [0.16, 1, 0.3, 1];

const Projects = () => {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const activeData = projects.find((p) => p.num === activeProject && p.hasDetails);

  return (
    <Section id="projects">
      <SectionHeading
        num="03"
        label="Projects"
        note="Selected work"
        title={
          <>
            Data <span className="italic-accent">workflows</span>
          </>
        }
      />

      {/* Structured project index */}
      <div className="rule-t">
        {projects.map((project, index) => (
          <motion.article
            key={project.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.04, ease: easeOut }}
            onClick={project.hasDetails ? () => setActiveProject(project.num) : undefined}
            className={`group relative rule-b py-10 lg:py-12 grid lg:grid-cols-12 gap-y-6 lg:gap-x-10 transition-colors ${
              project.hasDetails ? "cursor-pointer" : ""
            } hover:bg-surface/50`}
          >
            {/* index rail */}
            <div className="lg:col-span-2 flex lg:flex-col items-baseline lg:items-start gap-4 lg:gap-5">
              <div className="flex items-baseline gap-3">
                <span className="index-num">{project.num}</span>
                <span className="label">{project.type}</span>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="label link-underline inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                Repository <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* data figure — the visual proof for this project */}
            <div className="lg:col-span-3 max-w-sm lg:max-w-none">
              <ProjectFigure config={projectFigures[project.num]} />
            </div>

            {/* title + copy */}
            <div className="lg:col-span-7">
              <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.5rem)] leading-[1.08] max-w-[24ch] transition-colors group-hover:text-primary">
                {project.title}
              </h3>

              <div className="mt-5 grid sm:grid-cols-12 gap-x-10 gap-y-5">
                <p className="sm:col-span-7 text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
                  {project.description}
                </p>
                <div className="sm:col-span-5">
                  <div className="label mb-3">Stack</div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.hasDetails && (
                    <div className="label label-accent mt-5 inline-flex items-center gap-2">
                      Read case study <ArrowUpRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="pt-8 flex justify-end">
          <a
            href="https://github.com/Mo7ammedSalah-911"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            View more on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </Reveal>

      {/* Case study modal */}
      <AnimatePresence>
        {activeData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center p-0 sm:p-6 bg-background/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.45, ease: easeOut }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl my-0 sm:my-8 bg-background border"
              style={{ borderColor: "var(--rule-strong)" }}
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-colors bg-background"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>

{activeData.num === "01" ? (
                /* TelcoPulse case study */
                <div className="p-6 sm:p-12 space-y-14">
                  <header>
                    <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                      <span className="label">
                        <span className="label-accent">Case study</span>
                        <span className="mx-2 opacity-40">/</span>Distributed Telecom Analytics
                      </span>
                      <span className="label hidden sm:inline">2026 · In progress</span>
                    </div>
                    <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                      TelcoPulse — <span className="italic-accent">On-Premises Telecom Analytics</span>
                    </h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                      A distributed telecom analytics platform built on a real, six-laptop on-premises cluster—without cloud infrastructure. Developed as a team graduation project during the Huawei HCIA Big Data Training Program at NTI, it combines curated batch data with simulated real-time events and rule-based anomaly monitoring.
                    </p>
                  </header>

                  <section>
                    <div className="label pb-3 rule-b">Project scale</div>
                    <dl className="grid sm:grid-cols-3 lg:grid-cols-5 matrix">
                      {[
                        ["Cluster", "6 physical laptops"],
                        ["Curated records", "31,904,092"],
                        ["Source files", "9"],
                        ["LTE/NR base stations", "279"],
                        ["Deployment", "On-premises LAN"],
                      ].map(([label, value]) => (
                        <div key={label} className="p-5">
                          <dt className="label">{label}</dt>
                          <dd className="font-serif text-lg mt-3 leading-tight">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Platform architecture</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-3 matrix">
                      {[
                        ["On-premises cluster", "Six laptops connected over a local network; Docker Desktop and WSL 2 provide the runtime environment."],
                        ["Distributed processing", "Apache Spark and PySpark handle telecom data ingestion, cleaning, validation, and curation."],
                        ["Object storage", "RustFS provides S3-compatible storage for organized Parquet datasets."],
                        ["Event streaming", "A Python simulator generates 10 telecom events per second, streamed through Apache Kafka."],
                        ["Analytics database", "ClickHouse is part of the platform's analytical stack."],
                        ["Visualization", "Apache Superset is the planned visualization layer; the team is continuing ingestion and schema alignment."],
                      ].map(([layer, detail], index) => (
                        <li key={layer} className="p-5">
                          <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                          <h5 className="mt-4 font-serif text-lg leading-tight">{layer}</h5>
                          <p className="mt-2 text-sm text-muted-foreground text-pretty">{detail}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Batch data pipeline</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {["Raw telecom datasets — 9 source files", "PySpark ingestion, cleaning & validation", "Medallion flow — Raw → Processed → Curated", "Curated Parquet data stored in RustFS"].map((step, index) => (
                        <li key={step} className="p-5">
                          <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                          <div className="mt-4 text-sm leading-snug">{step}</div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Streaming anomaly scenarios</div>
                    <ul className="grid sm:grid-cols-2 matrix">
                      {[
                        "Resource utilization spikes",
                        "Throughput degradation",
                        "Radio signal quality issues",
                        "Unusual energy consumption",
                      ].map((scenario, index) => (
                        <li key={scenario} className="p-5">
                          <span className="index-num">{String(index + 1).padStart(2, "0")}</span>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{scenario}</p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Technology stack</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {["Apache Spark", "PySpark", "RustFS", "Apache Kafka", "ClickHouse", "Docker Desktop", "WSL 2", "Python", "Parquet", "Apache Superset — planned"].map((tool) => (
                        <span key={tool} className="chip">{tool}</span>
                      ))}
                    </div>
                  </section>

                  <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                    <h4 className="font-serif text-3xl leading-tight">Distributed systems, on real hardware</h4>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      Building across six physical machines surfaced practical distributed-systems challenges: Kafka advertised listeners, cross-node networking, Spark driver/executor communication, S3A connectivity, and resource-related executor failures. Resolving them strengthened the team's experience with infrastructure configuration, data reliability, and troubleshooting. The remaining ingestion work, streaming-schema alignment, and visualization layer are still in progress.
                    </p>
                  </section>

                  <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                    <a
                      href="https://github.com/Mo7ammedSalah-911/Telco_Pulse_V1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid sheen"
                    >
                      <Github className="w-3.5 h-3.5" /> View on GitHub
                    </a>
                    <button onClick={() => setActiveProject(null)} className="btn-ghost">
                      Close
                    </button>
                  </div>
                </div>
              ) : activeData.num === "02" ? (
                /* US Stocks Big Data Platform case study */
                <div className="p-6 sm:p-12 space-y-14">
                  <header>
                    <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                      <span className="label">
                        <span className="label-accent">Case study</span>
                        <span className="mx-2 opacity-40">/</span>Big Data Platform
                      </span>
                      <span className="label hidden sm:inline">2026</span>
                    </div>
                    <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                      US Stocks Big Data Platform <span className="italic-accent">(20 GB)</span>
                    </h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                      From 20 GB of market data to a complete Big Data Platform. This capstone project connects
                      streaming, distributed processing, storage, analytics, orchestration, machine learning, and
                      Generative AI into one reproducible pipeline — built as part of the Big Data Engineer certification
                      program at NTI / Huawei Egypt.
                    </p>
                  </header>

                  <section>
                    <div className="label pb-3 rule-b">Scale</div>
                    <dl className="grid sm:grid-cols-3 lg:grid-cols-5 matrix">
                      {usStocksScale.map(([k, v]) => (
                        <div key={k} className="p-5">
                          <dt className="label">{k}</dt>
                          <dd className="font-serif text-lg mt-3 leading-tight">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Architecture</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {usStocksArchitecture.map((a, i) => (
                        <li key={a.layer} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <h5 className="mt-4 font-serif text-lg leading-tight">{a.layer}</h5>
                          <p className="mt-2 text-sm text-muted-foreground text-pretty">{a.detail}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Supporting layers</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {usStocksSupporting.map((s) => (
                        <div key={s.layer} className="p-5">
                          <h5 className="font-serif text-lg leading-tight">{s.layer}</h5>
                          <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.detail}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Tech stack</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {usStocksStack.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Project pipeline</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {usStocksPipeline.map((step, i) => (
                        <li key={step} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <div className="mt-4 text-sm leading-snug">{step}</div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-3xl leading-tight">From raw market data to served insight</h4>
                      <span className="label label-accent shrink-0">End-to-end</span>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      The platform shows how individual technologies become useful only when wired together: Kafka
                      moves events, Spark processes them at scale, MinIO stores Parquet efficiently, PostgreSQL serves
                      analysts, Power BI visualizes KPIs, Airflow keeps everything on schedule, and Docker makes the
                      entire environment portable.
                    </p>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">What I learned</div>
                    <ul className="grid sm:grid-cols-2 matrix">
                      {usStocksLearnings.map((l) => (
                        <li key={l} className="p-5 text-sm text-muted-foreground text-pretty">{l}</li>
                      ))}
                    </ul>
                  </section>

                  <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                    <a
                      href="https://github.com/Mo7ammedSalah-911/Real-Time_US-Stocks_Data_Pipeline"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid sheen"
                    >
                      <Github className="w-3.5 h-3.5" /> View on GitHub
                    </a>
                    <button onClick={() => setActiveProject(null)} className="btn-ghost">
                      Close
                    </button>
                  </div>
                </div>
              ) : activeData.num === "06" ? (
                /* Egypt Used Car Market case study */
                <div className="p-6 sm:p-12 space-y-14">
                  <header>
                    <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                      <span className="label">
                        <span className="label-accent">Case study</span>
                        <span className="mx-2 opacity-40">/</span>Market Intelligence
                      </span>
                      <span className="label hidden sm:inline">2026</span>
                    </div>
                    <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                      Egypt Used Car Market — <span className="italic-accent">End-to-End Analytics</span>
                    </h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                      An end-to-end market intelligence pipeline transforming 15,850 Egyptian used-car
                      listings into warehouse-ready analytical data — from a Python scraper through
                      cleaning and feature engineering to Snowflake, Power BI, and a deployed Streamlit
                      app, delivering actionable pricing, geographic, inventory, and consumer-market insights.
                    </p>
                  </header>

                  <section>
                    <div className="label pb-3 rule-b">Dataset</div>
                    <dl className="grid sm:grid-cols-3 lg:grid-cols-6 matrix">
                      {[
                        ["Source", "Egyptian used-car listings"],
                        ["Records", "15,850"],
                        ["Columns", "14"],
                        ["Governorates", "27"],
                        ["Brands", "45+"],
                        ["Quality", "0 nulls"],
                      ].map(([k, v]) => (
                        <div key={k} className="p-5">
                          <dt className="label">{k}</dt>
                          <dd className="font-serif text-lg mt-3 leading-tight">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Project deliverables</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {carDeliverables.map((d) => (
                        <a
                          key={d.name}
                          href={d.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-6 group hover:bg-surface/50 transition-colors"
                        >
                          <h5 className="font-serif text-xl leading-tight group-hover:text-primary transition-colors">
                            {d.name}
                          </h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{d.purpose}</p>
                          <span className="mt-4 label label-accent inline-flex items-center gap-1.5">
                            Open <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Tech stack</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {["Python 3.10+", "Pandas", "SQL", "Snowflake", "Power BI", "Streamlit", "ETL", "Feature Engineering"].map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Project pipeline</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {carPipeline.map((step, i) => (
                        <li key={step} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <div className="mt-4 text-sm leading-snug">{step}</div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Market profile</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {carMarketProfile.map((g) => (
                        <div key={g.title} className="p-6">
                          <h5 className="font-serif text-xl leading-tight">{g.title}</h5>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {g.items.map((i) => (
                              <li key={i} className="rule-t pt-2 text-pretty">{i}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-3xl leading-tight">One governed source, two delivery layers</h4>
                      <span className="label label-accent shrink-0">0 nulls</span>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      The whole pipeline converges on a single warehouse-ready file —{" "}
                      <span className="text-foreground">cars_clean.csv</span> — 15,850 rows, 14 columns,
                      zero nulls. Cleaning and feature engineering happen upstream in Python, analytics are
                      written in SQL against Snowflake, and every downstream consumer (Power BI and
                      Streamlit) reads from the same governed source — so dashboards stay fast, consistent,
                      and audit-ready.
                    </p>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Top 8 business insights</div>
                    <ul className="grid sm:grid-cols-2 matrix">
                      {carInsights.map(([title, detail], i) => (
                        <li key={title} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <h5 className="mt-3 font-serif text-lg leading-tight text-pretty">{title}</h5>
                          <p className="mt-2 text-sm text-muted-foreground text-pretty">{detail}</p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Dataset schema — 14 columns</div>
                    <dl className="grid sm:grid-cols-2 matrix">
                      {carSchema.map(([col, type, desc]) => (
                        <div key={col} className="p-5">
                          <dt className="font-mono text-xs tracking-wider text-foreground">
                            {col} <span className="opacity-50">· {type}</span>
                          </dt>
                          <dd className="mt-2 text-sm text-muted-foreground text-pretty">{desc}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Business recommendations</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 matrix">
                      {carRecommendations.map((r) => (
                        <div key={r.group} className="p-6">
                          <h5 className="font-serif text-xl leading-tight">{r.group}</h5>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {r.items.map((i) => (
                              <li key={i} className="rule-t pt-2 text-pretty">{i}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                    <a
                      href="https://caregyptodc011.streamlit.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid sheen"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" /> Open Live App
                    </a>
                    <a
                      href="https://github.com/Mo7ammedSalah-911/Used_Car_Egypt_ODC"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      <Github className="w-3.5 h-3.5" /> View on GitHub
                    </a>
                    <button onClick={() => setActiveProject(null)} className="btn-ghost">
                      Close
                    </button>
                  </div>
                </div>
              ) : activeData.num === "05" ? (
                /* ViraLens case study */
                <div className="p-6 sm:p-12 space-y-14">
                  <header>
                    <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                      <span className="label">
                        <span className="label-accent">Case study</span>
                        <span className="mx-2 opacity-40">/</span>Data Analytics
                      </span>
                      <span className="label hidden sm:inline">2025</span>
                    </div>
                    <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                      Global COVID-19 Pandemic Analysis — <span className="italic-accent">ViraLens</span>
                    </h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                      An end-to-end analytics pipeline turning messy global pandemic data into clear,
                      comparable insight. Built on real-world data from Our World in Data, ViraLens handles
                      395K+ time-series rows across 80+ indicators with context-aware cleaning, engineered
                      features, four analysis notebooks and a modular Plotly Dash dashboard — plus Power BI
                      and Streamlit variants of the same analytical story.
                    </p>
                  </header>

                  <section>
                    <div className="label pb-3 rule-b">Dataset</div>
                    <dl className="grid sm:grid-cols-3 lg:grid-cols-6 matrix">
                      {[
                        ["Source", "Our World in Data"],
                        ["Coverage", "200+ countries"],
                        ["Period", "Jan 2020 – present"],
                        ["Records", "395,312"],
                        ["Columns", "80+ metrics"],
                        ["Granularity", "Daily per country"],
                      ].map(([k, v]) => (
                        <div key={k} className="p-5">
                          <dt className="label">{k}</dt>
                          <dd className="font-serif text-lg mt-3 leading-tight">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {["Cases", "Deaths", "Vaccinations", "Testing", "Demographics", "GDP & HDI", "Stringency index"].map((m) => (
                        <span key={m} className="chip">{m}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Objectives</div>
                    <ul className="grid sm:grid-cols-2 matrix">
                      {[
                        "Analyze global COVID-19 trends across countries and continents",
                        "Handle real-world data challenges — missing values, inconsistency, scale",
                        "Engineer features that make cross-country comparison meaningful",
                        "Apply industry-standard visualization practice end to end",
                        "Tell a compelling analytical story through interactive dashboards",
                        "Cover every chart type and interaction pattern in the curriculum",
                      ].map((o) => (
                        <li key={o} className="p-5 text-sm text-muted-foreground text-pretty">{o}</li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Tech stack</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {["Python", "Pandas", "NumPy", "Plotly", "Plotly Express", "Dash", "Dash Bootstrap", "Jupyter", "Gunicorn", "Power BI", "Streamlit"].map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Project pipeline</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {viralensPipeline.map((step, i) => (
                        <li key={step} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <div className="mt-4 text-sm leading-snug">{step}</div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Analysis notebooks</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {viralensNotebooks.map((n) => (
                        <div key={n.name} className="p-6">
                          <h5 className="font-mono text-xs tracking-wider text-foreground">{n.name}</h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{n.goal}</p>
                          <p className="mt-4 label">
                            <span className="label-accent">Output</span>
                            <span className="mx-2 opacity-40">/</span>
                            {n.output}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-3xl leading-tight">The missing values challenge</h4>
                      <span className="label label-accent shrink-0">Most critical</span>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      Missing values in this dataset were <span className="text-foreground">systematic, not random</span>.
                      Testing data was never reported by some countries, vaccination series only begin in late 2020,
                      and GDP is absent for a handful of territories — so blanket imputation would have silently
                      distorted every comparison.
                    </p>
                    <ul className="mt-6">
                      {[
                        ["Forward fill", "Cumulative metrics that carry over, e.g. total cases and total vaccinations"],
                        ["Interpolation", "Gradual changes between known values where time-continuity is valid"],
                        ["Keeping NaN", "Where the data was genuinely unavailable — never fabricate signal"],
                        ["Dropping columns", "Unreliable or sparsely populated features excluded from analysis"],
                      ].map(([k, v], i) => (
                        <li key={k} className="rule-t py-3 flex gap-4 text-sm text-muted-foreground">
                          <span className="index-num pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                          <span className="text-pretty">
                            <span className="text-foreground">{k}</span> — {v}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Feature engineering</div>
                    <div className="grid sm:grid-cols-3 matrix">
                      {[
                        { group: "Normalization", items: ["cases_per_million", "deaths_per_million"] },
                        { group: "Ratios", items: ["case_fatality_rate", "testing_rate", "vaccination_rate_pct"] },
                        { group: "Smoothing", items: ["cases_7day_ma", "deaths_7day_ma"] },
                      ].map((g) => (
                        <div key={g.group} className="p-5">
                          <div className="label">{g.group}</div>
                          <ul className="mt-4 space-y-2">
                            {g.items.map((i) => (
                              <li key={i} className="font-mono text-xs text-muted-foreground">{i}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground text-pretty">
                      Normalization levels the playing field between countries whose case counts span 0 to 100M+,
                      while 7-day moving averages strip reporting noise to reveal the underlying wave structure.
                    </p>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Dashboard — 13 chart types</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 matrix">
                      {viralensCharts.map((c) => (
                        <div key={c.section} className="p-5">
                          <h5 className="font-serif text-xl leading-tight">{c.section}</h5>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {c.charts.map((ch) => (
                              <li key={ch} className="rule-t pt-2 text-pretty">{ch}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Interactive components</div>
                    <dl className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {viralensControls.map(([k, v]) => (
                        <div key={k} className="p-5">
                          <dt className="text-sm text-foreground">{k}</dt>
                          <dd className="mt-2 text-sm text-muted-foreground text-pretty">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">KPI summary cards</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {viralensKpis.map((k) => (
                        <span key={k} className="chip">{k}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Dashboard variants</div>
                    <div className="grid sm:grid-cols-3 matrix">
                      {[
                        { name: "Plotly Dash", items: ["Modular layout / callbacks split", "Centralized config.py", "Responsive Bootstrap styling", "Gunicorn-ready deployment"] },
                        { name: "Power BI", items: ["KPI indicators", "Country & continent slicers", "Comparative visuals", "Trend analysis"] },
                        { name: "Streamlit", items: ["Interactive filters", "Dynamic charts", "Real-time exploration", "Shareable web app"] },
                      ].map((d) => (
                        <div key={d.name} className="p-6">
                          <h5 className="font-serif text-2xl">{d.name}</h5>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {d.items.map((i) => (
                              <li key={i} className="rule-t pt-2">{i}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Pitfalls avoided</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {viralensPitfalls.map(([bad, good]) => (
                        <div key={bad} className="p-5">
                          <div className="text-sm text-muted-foreground line-through opacity-60">{bad}</div>
                          <div className="mt-2 text-sm text-foreground text-pretty">{good}</div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Key insights</div>
                    <ul className="grid sm:grid-cols-2 matrix">
                      {viralensInsights.map((ins, i) => (
                        <li key={ins} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{ins}</p>
                        </li>
                      ))}
                    </ul>
                  </section>


                  <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                    <a
                      href="https://github.com/Mo7ammedSalah-911/Global-COVID-19-Pandemic-Analysis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid sheen"
                    >
                      <Github className="w-3.5 h-3.5" /> View on GitHub
                    </a>
                    <button onClick={() => setActiveProject(null)} className="btn-ghost">
                      Close
                    </button>
                  </div>
                </div>
              ) : activeData.num === "04" ? (
                /* Egypt Real Estate 2026 case study */
                <div className="p-6 sm:p-12 space-y-14">
                  <header>
                    <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                      <span className="label">
                        <span className="label-accent">Case study</span>
                        <span className="mx-2 opacity-40">/</span>Analytics + ML
                      </span>
                      <span className="label hidden sm:inline">2026</span>
                    </div>
                    <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                      Egypt Real Estate 2026 — <span className="italic-accent">End-to-End Analytics</span>
                    </h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                      A complete analytics pipeline on Egypt's real estate market — from raw CSV ingestion to
                      interactive BI dashboards. The project deliberately separates concerns: notebooks handle
                      heavy statistical modeling, machine learning, and NLP, while dashboards stay strictly
                      descriptive, fast, and executive-friendly.
                    </p>
                  </header>

                  <section>
                    <div className="label pb-3 rule-b">Dataset</div>
                    <dl className="grid sm:grid-cols-3 lg:grid-cols-6 matrix">
                      {[
                        ["Source", "PropertyFinder Egypt"],
                        ["Size", "39,713 rows"],
                        ["Columns", "53 raw + engineered"],
                        ["Coverage", "6 cities"],
                        ["Offering types", "Buy · Rent"],
                        ["Currency", "Egyptian Pound (EGP)"],
                      ].map(([k, v]) => (
                        <div key={k} className="p-5">
                          <dt className="label">{k}</dt>
                          <dd className="font-serif text-lg mt-3 leading-tight">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {["Cairo", "Giza", "Alexandria", "North Coast", "Red Sea", "Suez"].map((c) => (
                        <span key={c} className="chip">{c}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Project deliverables</div>
                    <div className="grid sm:grid-cols-3 matrix">
                      {egyptDeliverables.map((d) => (
                        <a
                          key={d.name}
                          href={d.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-6 group hover:bg-surface/50 transition-colors"
                        >
                          <h5 className="font-serif text-xl leading-tight group-hover:text-primary transition-colors">
                            {d.name}
                          </h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{d.purpose}</p>
                          <span className="mt-4 label label-accent inline-flex items-center gap-1.5">
                            View <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Tech stack</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "NLTK", "TextBlob", "VADER", "Power BI", "Tableau", "Jupyter"].map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Project pipeline</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {egyptPipeline.map((step, i) => (
                        <li key={step} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <div className="mt-4 text-sm leading-snug">{step}</div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Analytical notebooks</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {egyptNotebooks.map((n) => (
                        <div key={n.name} className="p-6">
                          <h5 className="font-mono text-xs tracking-wider text-foreground">{n.name}</h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{n.goal}</p>
                          <p className="mt-4 label">
                            <span className="label-accent">Output</span>
                            <span className="mx-2 opacity-40">/</span>
                            {n.output}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Engineered columns</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 matrix">
                      {egyptEngineeredColumns.map((c) => (
                        <div key={c.column} className="p-5">
                          <dt className="font-mono text-xs text-foreground">{c.column}</dt>
                          <dd className="mt-2 text-xs text-muted-foreground text-pretty">{c.formula}</dd>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{c.purpose}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Machine learning models</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {egyptMLModels.map((m) => (
                        <div key={m.target} className="p-6">
                          <h5 className="font-serif text-xl leading-tight">{m.target}</h5>
                          <p className="mt-2 text-sm text-muted-foreground">{m.split}</p>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {m.models.map((model) => (
                              <li key={model} className="rule-t pt-2">{model}</li>
                            ))}
                          </ul>
                          <p className="mt-4 label">
                            <span className="label-accent">Metrics</span>
                            <span className="mx-2 opacity-40">/</span>
                            {m.metrics}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">NLP pipeline</div>
                    <dl className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {egyptNLPStages.map((n) => (
                        <div key={n.stage} className="p-5">
                          <dt className="text-sm text-foreground">{n.stage}</dt>
                          <dd className="mt-2 text-sm text-muted-foreground text-pretty">{n.detail}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-3xl leading-tight">BI dashboards: purely descriptive</h4>
                      <span className="label label-accent shrink-0">Clean data only</span>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      Dashboards consume only the cleaned dataset — never model outputs — so they load instantly
                      and stay easy to read for stakeholders.
                    </p>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Power BI — 4-page executive suite</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {egyptPowerBIPages.map((p) => (
                        <div key={p.name} className="p-6">
                          <h5 className="font-serif text-2xl">{p.name}</h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{p.visuals}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Tableau — 3 descriptive dashboards</div>
                    <div className="grid sm:grid-cols-3 matrix">
                      {egyptTableauDashboards.map((d) => (
                        <div key={d.name} className="p-5">
                          <h5 className="font-serif text-xl leading-tight">{d.name}</h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{d.visuals}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Design decisions</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {egyptDesignDecisions.map(([q, a]) => (
                        <div key={q} className="p-5">
                          <div className="text-sm text-foreground text-pretty">{q}</div>
                          <div className="mt-2 text-sm text-muted-foreground text-pretty">{a}</div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                    <a
                      href="https://github.com/Mo7ammedSalah-911/Egypt_Real_Estate_Data_Analysis_2026/tree/main"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid sheen"
                    >
                      <Github className="w-3.5 h-3.5" /> View on GitHub
                    </a>
                    <button onClick={() => setActiveProject(null)} className="btn-ghost">
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                /* DataDose case study */
                <div className="p-6 sm:p-12 space-y-14">
                  <header>
                    <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
                      <span className="label">
                        <span className="label-accent">Case study</span>
                        <span className="mx-2 opacity-40">/</span>Clinical Decision Intelligence
                      </span>
                      <span className="label hidden sm:inline">2026</span>
                    </div>
                    <h3 className="display-xl mt-6 text-[clamp(2rem,5.5vw,4rem)] max-w-[16ch]">
                      DataDose — <span className="italic-accent">Clinical Decision Intelligence</span>
                    </h3>
                    <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground max-w-2xl text-pretty">
                      An enterprise-grade AI-powered Clinical Decision Intelligence Platform that bridges graph
                      database technology, real-time streaming, and generative AI to deliver polypharmacy safety
                      at the point of care — backed by a production-quality data engineering pipeline from raw
                      pharmacy records to a governed Snowflake analytics warehouse, containerized end-to-end and
                      orchestrated by Airflow.
                    </p>
                  </header>

                  <section>
                    <div className="label pb-3 rule-b">Dataset & knowledge graph</div>
                    <dl className="grid sm:grid-cols-4 matrix">
                      {[
                        ["Source", "Pharmacy records"],
                        ["Graph nodes", "3,656+"],
                        ["Relationships", "INTERACTS_WITH · TREATS · CAUSES_REACTION"],
                        ["Pipeline stages", "5"],
                      ].map(([k, v]) => (
                        <div key={k} className="p-5">
                          <dt className="label">{k}</dt>
                          <dd className="font-serif text-xl mt-3 leading-tight">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Tech stack</div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {datadoseStack.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Data engineering pipeline</div>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-5 matrix">
                      {datadosePipeline.map((step, i) => (
                        <li key={step} className="p-5">
                          <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                          <div className="mt-4 text-sm leading-snug">{step}</div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="border-l-2 pl-6 sm:pl-8" style={{ borderColor: "hsl(var(--primary))" }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-3xl leading-tight">Three-layer architecture</h4>
                      <span className="label label-accent shrink-0">End-to-end</span>
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      DataDose operates as a unified system where the live clinical application, data engineering
                      platform, and orchestration layer all model the same pharmaceutical knowledge base.
                    </p>
                    <ul className="mt-6">
                      {[
                        "Live Clinical Application — Next.js 15 + FastAPI + Neo4j AuraDB with role-based dashboards",
                        "Data Engineering Platform — Batch + streaming pipeline from CSV to Kafka to Databricks to Snowflake",
                        "Orchestration Layer — Apache Airflow triggers, schedules, and monitors every pipeline stage",
                      ].map((item, i) => (
                        <li key={item} className="rule-t py-3 flex gap-4 text-sm text-muted-foreground">
                          <span className="index-num pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                          <span className="text-pretty">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Clinical intelligence capabilities</div>
                    <ul className="grid sm:grid-cols-2 matrix">
                      {datadoseCapabilities.map((c) => (
                        <li key={c.title} className="p-5">
                          <h5 className="font-serif text-xl leading-tight">{c.title}</h5>
                          <p className="mt-3 text-sm text-muted-foreground text-pretty">{c.description}</p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Knowledge graph schema</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 matrix">
                      {datadoseGraph.map((g) => (
                        <div key={g.node} className="p-5">
                          <dt className="label">{g.node}</dt>
                          <dd className="font-serif text-xl mt-3 leading-tight">{g.count}</dd>
                          <p className="mt-2 text-xs text-muted-foreground text-pretty">{g.props}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="label pb-3 rule-b">Power BI analytics</div>
                    <div className="grid sm:grid-cols-2 matrix">
                      {datadoseAnalytics.map((d) => (
                        <div key={d.name} className="p-6">
                          <h5 className="font-serif text-2xl">{d.name}</h5>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {d.items.map((i) => (
                              <li key={i} className="rule-t pt-2">{i}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="flex flex-col sm:flex-row gap-3 rule-t pt-8">
                    <a
                      href="https://datadoseinfo.lovable.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid sheen"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" /> Visit DataDose Hub
                    </a>
                    <button onClick={() => setActiveProject(null)} className="btn-ghost">
                      Close
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default Projects;
