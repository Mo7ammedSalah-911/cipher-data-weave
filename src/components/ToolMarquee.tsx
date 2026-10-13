import powerbiIcon from "@/assets/icons/powerbi.svg";
import tableauIcon from "@/assets/icons/tableau.svg";
import excelIcon from "@/assets/icons/microsoftexcel.svg";
import vscodeIcon from "@/assets/icons/visualstudiocode.svg";

/**
 * Toolchain marquee — a continuously scrolling strip of the production stack.
 * Icons are official brand marks (simple-icons CDN, tinted for the dark theme,
 * with local SVGs for the marks removed from the CDN). Hover pauses the strip.
 */

type IconSpec = { slug?: string; file?: string; color?: string };

const tools: { name: string; icon: IconSpec }[] = [
  { name: "Python", icon: { slug: "python" } },
  { name: "SQL", icon: { slug: "sqlite", color: "5E9FD4" } },
  { name: "Spark", icon: { slug: "apachespark" } },
  { name: "Kafka", icon: { slug: "apachekafka", color: "D8DCE3" } },
  { name: "Airflow", icon: { slug: "apacheairflow" } },
  { name: "Power BI", icon: { file: powerbiIcon } },
  { name: "Tableau", icon: { file: tableauIcon } },
  { name: "Snowflake", icon: { slug: "snowflake" } },
  { name: "Docker", icon: { slug: "docker" } },
  { name: "Pandas", icon: { slug: "pandas", color: "8B7BE8" } },
  { name: "NumPy", icon: { slug: "numpy", color: "4DABCF" } },
  { name: "Hadoop", icon: { slug: "apachehadoop" } },
  { name: "Databricks", icon: { slug: "databricks" } },
  { name: "Scikit-learn", icon: { slug: "scikitlearn" } },
  { name: "Streamlit", icon: { slug: "streamlit" } },
  { name: "Git", icon: { slug: "git" } },
  { name: "Jupyter", icon: { slug: "jupyter" } },
  { name: "Excel", icon: { file: excelIcon } },
  { name: "VS Code", icon: { file: vscodeIcon } },
];

const ToolIcon = ({ spec }: { spec: IconSpec }) => {
  const src = spec.file ?? (spec.slug ? `https://cdn.simpleicons.org/${spec.slug}${spec.color ? `/${spec.color}` : ""}` : null);
  if (!src) return null;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="tool-icon w-4 h-4 shrink-0 opacity-85 saturate-[.9] transition-[opacity,filter] duration-300 group-hover/marquee:opacity-100 group-hover/marquee:saturate-100"
    />
  );
};

const ToolMarquee = () => {
  const row = [...tools, ...tools];
  return (
    <div className="mt-14 lg:mt-20 rule-t">
      <div className="shell py-5">
        <div className="flex items-baseline justify-between gap-4 pb-3 rule-b">
          <span className="label">Toolchain — in production</span>
          <span className="label label-accent hidden sm:inline">Continuous</span>
        </div>
      </div>
      <div className="marquee group/marquee" role="img" aria-label="Toolchain: Python, SQL, Spark, Kafka, Airflow, Power BI, Tableau, Snowflake, Docker and more">
        <div className="marquee-track">
          {row.map((t, i) => (
            <span key={`${t.name}-${i}`} className="marquee-item" aria-hidden={i >= tools.length}>
              <ToolIcon spec={t.icon} />
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ToolMarquee;
