# Data Insights Hub

%% start of file `template.tex'
\documentclass[11pt,a4paper,roman]{moderncv}

% -------------------- STYLE --------------------
\moderncvstyle{banking}
\moderncvcolor{blue}
\nopagenumbers{}

% -------------------- PACKAGES --------------------
\usepackage[utf8]{inputenc}
\usepackage{fontspec}
\usepackage{ragged2e}
\usepackage[scale=0.82]{geometry}
\usepackage[hidelinks]{hyperref}

% -------------------- CUSTOM COMMAND --------------------
\newcommand*{\customcventry}[7][1em]{%
  \textbf{#4}\hfill\textbf{#5}\\
  \textit{#3}\hfill\textit{#2}\\
  #7
  \par\addvspace{#1}
}

% Project entry: title (left) | GitHub repo (right)
\newcommand{\projectentry}[2]{%
  \textbf{#2}\hfill \href{#1}{GitHub Repository}\\
  \vspace{0.3em}
}

% -------------------- PERSONAL DATA --------------------
\name{Mohammed}{Salah}
\title{Data Engineer}
\address{Giza, Egypt}{}{}

% -------------------- DOCUMENT --------------------
\begin{document}
\makecvtitle
\vspace*{-10mm}

% -------------------- CONTACT INFO --------------------
\begin{center}
\small
Email: \href{mailto:mohammedsalahemam01@gmail.com}{mohammedsalahemam01@gmail.com}
\quad | \quad
Phone: +20 115 427 4602
\quad | \quad
LinkedIn: \href{https://www.linkedin.com/in/mohammed-01-salah}{linkedin.com/in/mohammed-01-salah}
\quad | \quad
GitHub: \href{https://github.com/MohammedAhmed-01}{github.com/MohammedAhmed-01}
\end{center}

\vspace{3mm}

% -------------------- PROFILE --------------------
\section{PROFILE}
\small{
Data Engineer with hands-on experience designing and implementing ETL/ELT pipelines, data models, and analytics workflows using Python and SQL. Trained through Digital Egypt Pioneers Initiative (DEPI), Information Technology Institute (ITI), and the IBM Data Engineering Professional Certificate. Strong focus on scalable data architectures, data quality, and delivering business-driven insights.
}

% -------------------- EDUCATION --------------------
\section{EDUCATION}

\customcventry
{Sep 2023 -- Expected Jun 2027}
{Cairo, Egypt}
{B.Sc. in Data Science}
{Helwan National University (HNU)}
{}
{\small Relevant coursework includes Data Analysis, Machine Learning, Database Management, and Business Intelligence.}

% -------------------- EXPERIENCE --------------------
\section{EXPERIENCE}

\customcventry
{Dec 2025 -- Present}
{Cairo, Egypt}
{Data Engineer Intern}
{Digital Egypt Pioneers Initiative (DEPI)}
{}
{\begin{itemize}
  \item Designed and maintained ETL/ELT pipelines to support analytics platforms and enterprise reporting.
  \item Cleaned, transformed, and integrated data using Python (Pandas) and advanced SQL.
  \item Optimized relational database schemas to improve query performance and data accessibility.
  \item Applied best practices in data modeling, pipeline orchestration, and data quality assurance.
  \item Collaborated with engineering and analytics teams to deliver scalable, production-ready data solutions.
\end{itemize}}

\customcventry
{Sep 2025 -- Oct 2025}
{Cairo, Egypt}
{Business Intelligence Intern}
{Information Technology Institute (ITI)}
{}
{\begin{itemize}
  \item Developed interactive dashboards using Power BI and Tableau to visualize key business KPIs.
  \item Wrote optimized SQL queries to support analytical reporting and performance analysis.
  \item Performed data validation, reconciliation, and transformation using Power Query, DAX, SSIS, and SSRS.
  \item Delivered actionable insights to stakeholders through structured BI workflows.
\end{itemize}}

\customcventry
{Dec 2025 -- Present}
{Online}
{Data Engineering Intern}
{Coursera -- IBM Data Engineering Professional Certificate}
{}
{\begin{itemize}
  \item Completed an industry-aligned data engineering program focused on practical, job-ready skills.
  \item Built ETL pipelines using Python and SQL for data ingestion, transformation, and loading.
  \item Worked with relational and NoSQL databases and modern data warehousing concepts.
  \item Implemented batch and streaming data pipelines using Apache Spark, Hadoop, Airflow, and Kafka.
  \item Earned the IBM Data Engineering Professional Certificate.
\end{itemize}}

% -------------------- PROJECTS --------------------
\section{PROJECTS}

\projectentry
{https://github.com/MohammedAhmed-01/Customer-Churn-Analysis-Telecom-Industry}
{Customer Churn Analysis -- Telecom Industry}

\begin{itemize}
  \item Built an end-to-end customer churn analysis pipeline using Python.
  \item Performed data cleaning, exploratory data analysis, feature engineering, and statistical validation.
  \item Applied hypothesis testing (t-test, Chi-Square, ANOVA) and Principal Component Analysis (PCA).
  \item Identified key churn drivers and translated insights into customer retention strategies.
\end{itemize}

\vspace{0.6em}

\projectentry
{https://github.com/MohammedAhmed-01/Hospital-Healthcare-Analytics-Dashboard}
{Hospital Healthcare Analytics Dashboard}

\begin{itemize}
  \item Designed a professional Power BI dashboard to analyze hospital operations and financial performance.
  \item Developed KPIs for patient flow, appointments, services, and departmental performance.
  \item Implemented DAX measures and interactive filters to support operational decision-making.
\end{itemize}

\vspace{0.6em}

\projectentry
{https://github.com/MohammedAhmed-01/Used-Car-Price-Prediction-Machine-Learning-Regression-Project}
{Used Car Price Prediction -- Machine Learning Regression}

\begin{itemize}
  \item Built a machine learning regression pipeline in Python to predict used car prices.
  \item Performed data preprocessing, feature engineering, and exploratory analysis on real-world datasets.
  \item Trained and evaluated Linear Regression and Decision Tree models using RMSE and R\textsuperscript{2}.
\end{itemize}

% -------------------- SKILLS --------------------
\section{SKILLS}
\small{
\begin{itemize}
  \item \textbf{Programming:} Python (Pandas, NumPy), SQL, DAX
  \item \textbf{Data Engineering:} ETL/ELT Pipelines, Data Cleaning, Pipeline Orchestration, Data Quality
  \item \textbf{Big Data:} Apache Spark, Hadoop, Kafka, Airflow
  \item \textbf{Cloud Platforms:} AWS, Azure, GCP (Foundational knowledge)
  \item \textbf{Containers \& DevOps:} Docker, Kubernetes (Foundational knowledge)
  \item \textbf{BI \& Analytics:} Power BI, Tableau, KPI Dashboards
  \item \textbf{Databases:} Relational Databases, Schema Design, Performance Optimization, NoSQL (Basics)
  \item \textbf{Tools:} Git, Excel, Power Query, SSIS, SSRS
\end{itemize}
}

\end{document}
%% end of file

create professional protoflio for me

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mohammedsalahportfolio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/aa5b1089-c4f8-4bda-83be-655ce045f230).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
