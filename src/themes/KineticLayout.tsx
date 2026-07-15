/**
 * KINETIC OS
 * The portfolio behaves like an operating system surface.
 * - Top command bar (⌘K style) + persistent bottom status strip
 * - Home = bento dashboard of live tiles
 * - Clicking a tile expands it into a full "workspace" with a back chip
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import mohammedPhoto from "@/assets/mohammed-photo.jpeg";
import {
  ABOUT,
  CERTS,
  EXPERIENCE,
  IDENTITY,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
} from "@/content/portfolio";

const useClock = () => {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  return t;
};

const useTilt = () => {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    (e.currentTarget as HTMLElement).style.setProperty("--mx", `${e.clientX - r.left}px`);
    (e.currentTarget as HTMLElement).style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return onMove;
};

/* ─── Chrome ───────────────────────────────────────────── */

const CommandBar = ({
  onOpen,
  onHome,
}: {
  onOpen: (id: WorkspaceId) => void;
  onHome: () => void;
}) => {
  const items: { id: WorkspaceId; label: string; hint: string }[] = [
    { id: "home", label: "home", hint: "H" },
    { id: "about", label: "about", hint: "A" },
    { id: "work", label: "work", hint: "W" },
    { id: "systems", label: "systems", hint: "S" },
    { id: "services", label: "services", hint: "V" },
    { id: "activity", label: "activity", hint: "L" },
    { id: "contact", label: "contact", hint: "C" },
  ];
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-3 py-2 rounded-full k-mono text-[11px]"
      style={{
        background: "hsl(220 20% 8% / 0.85)",
        border: "1px solid hsl(220 12% 22%)",
        backdropFilter: "blur(18px)",
        boxShadow: "0 10px 40px -12px hsl(220 40% 0% / 0.6)",
      }}>
      <button onClick={onHome} className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-[hsl(220_15%_14%)] transition-colors">
        <span className="k-dot" />
        <span className="k-mono uppercase tracking-[0.16em]" style={{ color: "var(--k-cyan)" }}>MS<span className="opacity-60">_OS</span></span>
      </button>
      <span className="w-px h-4 bg-[hsl(220_12%_22%)]" />
      <nav className="hidden md:flex items-center gap-0.5">
        {items.slice(1).map((it) => (
          <button key={it.id} onClick={() => onOpen(it.id)}
            className="group relative flex items-center gap-2 px-3 py-1 rounded-full text-[hsl(220_10%_78%)] hover:text-white transition-colors">
            <span>{it.label}</span>
            <span className="k-key opacity-60 group-hover:opacity-100">{it.hint}</span>
          </button>
        ))}
      </nav>
      <span className="hidden md:block w-px h-4 bg-[hsl(220_12%_22%)]" />
      <a href={`mailto:${IDENTITY.email}`}
        className="flex items-center gap-2 px-3 py-1 rounded-full text-[hsl(220_40%_6%)]"
        style={{ background: "var(--k-cyan)" }}>
        <span className="uppercase tracking-[0.18em] font-semibold">Hire</span>
        <span aria-hidden>↗</span>
      </a>
    </header>
  );
};

const StatusStrip = ({ active }: { active: string }) => {
  const t = useClock();
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-[hsl(220_12%_20%)] bg-[hsl(220_22%_4%)]/90 backdrop-blur px-4 py-2 flex items-center justify-between k-mono text-[10.5px] text-[hsl(220_10%_65%)]">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5"><span className="k-dot" /> online</span>
        <span className="hidden sm:inline">focus:<span className="text-white ml-1">{active}</span></span>
        <span className="hidden md:inline opacity-70">uptime 99.98%</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden sm:inline">{IDENTITY.location}</span>
        <span className="tabular-nums">{t.toISOString().slice(11, 19)} UTC</span>
      </div>
    </footer>
  );
};

/* ─── Bento tiles ──────────────────────────────────────── */

const Tile = ({
  className = "",
  onClick,
  children,
  span = "1x1",
  label,
  interactive = true,
}: {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
  span?: "1x1" | "2x1" | "2x2" | "3x1" | "3x2" | "1x2";
  label?: string;
  interactive?: boolean;
}) => {
  const spanMap: Record<string, string> = {
    "1x1": "md:col-span-3 md:row-span-2",
    "2x1": "md:col-span-6 md:row-span-2",
    "2x2": "md:col-span-6 md:row-span-4",
    "3x1": "md:col-span-9 md:row-span-2",
    "3x2": "md:col-span-9 md:row-span-4",
    "1x2": "md:col-span-3 md:row-span-4",
  };
  const tilt = useTilt();
  return (
    <motion.button
      layout
      onMouseMove={tilt}
      onClick={onClick}
      whileTap={interactive ? { scale: 0.99 } : undefined}
      className={`k-tile text-left p-5 flex flex-col min-h-[160px] ${spanMap[span]} ${className} ${interactive ? "cursor-pointer" : "cursor-default"}`}
    >
      {label && (
        <div className="flex items-center justify-between mb-3">
          <span className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_62%)]">{label}</span>
          {interactive && <span className="k-mono text-[10px] text-[hsl(220_10%_62%)] group-hover:text-white">↗</span>}
        </div>
      )}
      <div className="flex-1 min-h-0 w-full">{children}</div>
    </motion.button>
  );
};

/* Individual tile inner contents (Home dashboard) */

const IdentityTile = () => (
  <div className="flex flex-col h-full justify-between">
    <div className="flex items-start gap-4">
      <div className="relative shrink-0">
        <div className="absolute -inset-1 rounded-full border border-dashed border-[hsl(174_82%_55%/0.4)]" style={{ animation: "k-orbit 30s linear infinite" }} />
        <img src={mohammedPhoto} alt="Mohammed Salah" className="w-20 h-20 rounded-full object-cover border border-[hsl(174_82%_55%/0.35)]" />
        <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-[hsl(220_20%_6%)]" style={{ background: "var(--k-lime)" }} />
      </div>
      <div>
        <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)]">/identity</div>
        <div className="k-display font-bold text-3xl mt-1 leading-none">{IDENTITY.name}</div>
        <div className="mt-2 k-body text-[13px] text-[hsl(220_10%_78%)]">{IDENTITY.role}</div>
      </div>
    </div>
    <div className="mt-6 pt-4 border-t border-[hsl(220_12%_18%)] flex items-center gap-2 flex-wrap">
      <span className="k-chip"><span className="k-dot" /> Available</span>
      <span className="k-chip">{IDENTITY.location}</span>
      <span className="k-chip">Response &lt; 24h</span>
    </div>
  </div>
);

const TypingTile = () => {
  const words = ["engineer.", "analyst.", "pipelines.", "insights."];
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const w = words[i];
    let idx = 0;
    const int = setInterval(() => {
      idx++;
      setTxt(w.slice(0, idx));
      if (idx >= w.length) {
        clearInterval(int);
        setTimeout(() => setI((n) => (n + 1) % words.length), 1400);
        setTimeout(() => setTxt(""), 1400);
      }
    }, 90);
    return () => clearInterval(int);
  }, [i]);
  return (
    <div className="flex flex-col h-full justify-center">
      <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)]">/prompt</div>
      <div className="k-display text-4xl md:text-5xl font-bold leading-tight mt-2">
        <span className="k-glow-text">$</span>{" "}
        <span className="text-white">salah -run --mode=</span>
        <span className="text-white">{txt}</span>
        <span className="k-blink" style={{ color: "var(--k-cyan)" }}>▍</span>
      </div>
      <div className="k-mono text-[11.5px] text-[hsl(220_10%_70%)] mt-4 leading-relaxed max-w-lg">
        {IDENTITY.tagline}
      </div>
    </div>
  );
};

const MetricTile = ({ label, value, sub, tone = "cyan" }: { label: string; value: string; sub: string; tone?: "cyan" | "violet" | "amber" | "lime" }) => {
  const c = { cyan: "var(--k-cyan)", violet: "var(--k-violet)", amber: "var(--k-amber)", lime: "var(--k-lime)" }[tone];
  return (
    <div className="flex flex-col h-full justify-between">
      <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)]">{label}</div>
      <div>
        <div className="k-display font-bold text-4xl tabular-nums" style={{ color: c }}>{value}</div>
        <div className="k-mono text-[10.5px] text-[hsl(220_10%_65%)] mt-1">{sub}</div>
      </div>
    </div>
  );
};

const LatestProjectTile = ({ onClick }: { onClick: () => void }) => {
  const p = PROJECTS[0];
  return (
    <div className="flex flex-col h-full justify-between" onClick={onClick}>
      <div>
        <div className="flex items-center gap-2">
          <span className="k-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--k-violet)" }}>Latest ship</span>
          <span className="k-chip" style={{ background: "hsl(268 60% 20% / 0.5)", borderColor: "hsl(268 82% 68% / 0.35)", color: "hsl(268 82% 78%)" }}>{p.type}</span>
        </div>
        <div className="k-display font-bold text-2xl mt-3 leading-tight">{p.title}</div>
        <p className="k-body text-[13px] text-[hsl(220_10%_78%)] mt-2 leading-relaxed">{p.short}</p>
      </div>
      <div className="mt-4 flex items-center gap-3 pt-4 border-t border-[hsl(220_12%_18%)]">
        <span className="k-mono text-[10.5px] text-[hsl(220_10%_65%)]">{p.impact}</span>
        <span className="ml-auto k-mono text-[10.5px]" style={{ color: "var(--k-cyan)" }}>Open →</span>
      </div>
    </div>
  );
};

const RadarTile = () => {
  // simple radar
  const groups = SKILL_GROUPS.slice(0, 7);
  const cx = 100, cy = 100, r = 84;
  const angle = (i: number) => (Math.PI * 2 * i) / groups.length - Math.PI / 2;
  const scores = [0.9, 0.95, 0.88, 0.9, 0.82, 0.78, 0.8];
  const pts = groups.map((_, i) => {
    const a = angle(i);
    return [cx + Math.cos(a) * r * scores[i], cy + Math.sin(a) * r * scores[i]] as const;
  });
  const ring = (k: number) =>
    groups.map((_, i) => {
      const a = angle(i);
      return `${cx + Math.cos(a) * r * k},${cy + Math.sin(a) * r * k}`;
    }).join(" ");
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between">
        <div>
          <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)]">/capability_radar</div>
          <div className="k-display font-bold text-xl mt-1">Systems in use</div>
        </div>
        <span className="k-chip">7 domains</span>
      </div>
      <div className="flex-1 grid grid-cols-2 gap-4 mt-4 items-center min-h-0">
        <svg viewBox="0 0 200 200" className="w-full h-auto">
          {[0.25, 0.5, 0.75, 1].map((k) => (
            <polygon key={k} points={ring(k)} fill="none" stroke="hsl(174 82% 55% / 0.15)" />
          ))}
          {groups.map((_, i) => {
            const a = angle(i);
            return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke="hsl(174 82% 55% / 0.12)" />;
          })}
          <motion.polygon
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
            style={{ transformOrigin: "50% 50%" }}
            points={pts.map((p) => p.join(",")).join(" ")}
            fill="hsl(174 82% 55% / 0.22)" stroke="hsl(174 82% 55%)" strokeWidth={1.5}
          />
          {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5} fill="hsl(174 82% 65%)" />)}
        </svg>
        <ul className="space-y-1.5 min-w-0">
          {groups.map((g, i) => (
            <li key={g.title} className="flex items-center justify-between k-mono text-[10.5px]">
              <span className="truncate text-[hsl(220_10%_78%)]">{g.title}</span>
              <span className="tabular-nums" style={{ color: "var(--k-cyan)" }}>{Math.round(scores[i] * 100)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const AboutTile = ({ onClick }: { onClick: () => void }) => (
  <div className="flex flex-col h-full" onClick={onClick}>
    <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)]">/about.md</div>
    <div className="k-display font-bold text-xl mt-1">The full data lifecycle,<br />engineered end-to-end.</div>
    <p className="k-body text-[13px] text-[hsl(220_10%_78%)] mt-3 leading-relaxed line-clamp-5">
      {ABOUT.paragraphs[0]}
    </p>
    <div className="mt-auto pt-3 k-mono text-[10.5px]" style={{ color: "var(--k-cyan)" }}>Open workspace →</div>
  </div>
);

const NowTile = () => (
  <div className="flex flex-col h-full justify-between">
    <div>
      <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)]">/now_playing</div>
      <div className="k-display font-bold text-xl mt-1">DEPI · Data Engineer Intern</div>
      <div className="k-mono text-[11px] text-[hsl(220_10%_70%)] mt-1">Cairo · Dec 2025 → present</div>
    </div>
    <div className="mt-3">
      <div className="flex items-center gap-2 k-mono text-[10.5px] text-[hsl(220_10%_65%)]">
        <span className="k-dot k-dot-amber" /> currently: ETL pipelines · schema tuning
      </div>
      <div className="mt-2 h-1 rounded bg-[hsl(220_12%_18%)] overflow-hidden">
        <motion.div
          initial={{ width: "0%" }} animate={{ width: ["10%", "80%", "45%"] }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="h-full" style={{ background: "linear-gradient(90deg, var(--k-cyan), var(--k-violet))" }}
        />
      </div>
    </div>
  </div>
);

/* ─── Workspaces (opened tiles) ────────────────────────── */

type WorkspaceId = "home" | "about" | "work" | "systems" | "services" | "activity" | "contact";

const WorkspaceShell = ({ title, subtitle, onBack, children }: { title: string; subtitle?: string; onBack: () => void; children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 12, scale: 0.985 }}
    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
    className="min-h-screen pt-24 pb-24 px-4 md:px-10"
  >
    <div className="max-w-[1240px] mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={onBack} className="k-chip hover:!border-[hsl(174_82%_55%/0.5)] hover:!text-white">← back to home</button>
        <span className="k-mono text-[10.5px] text-[hsl(220_10%_65%)] uppercase tracking-[0.22em]">workspace / {title.toLowerCase()}</span>
      </div>
      <h1 className="k-display font-bold text-4xl md:text-6xl tracking-tight leading-[1.02]">{title}</h1>
      {subtitle && <p className="k-body text-[15px] text-[hsl(220_10%_75%)] mt-3 max-w-2xl">{subtitle}</p>}
      <div className="mt-10">{children}</div>
    </div>
  </motion.div>
);

const AboutWorkspace = ({ onBack }: { onBack: () => void }) => (
  <WorkspaceShell title="About" subtitle={ABOUT.headline} onBack={onBack}>
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        {ABOUT.paragraphs.map((p, i) => (
          <p key={i} className="k-body text-[15px] text-[hsl(220_10%_82%)] leading-[1.75]">{p}</p>
        ))}
      </div>
      <aside className="k-tile-flat p-5 h-fit">
        <div className="k-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(220_10%_65%)] mb-3">facts</div>
        <dl className="space-y-3">
          {ABOUT.facts.map((f) => (
            <div key={f.k}>
              <dt className="k-mono text-[10.5px] text-[hsl(220_10%_60%)] uppercase tracking-[0.18em]">{f.k}</dt>
              <dd className="k-display text-[15px] mt-0.5">{f.v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  </WorkspaceShell>
);

const WorkWorkspace = ({ onBack }: { onBack: () => void }) => (
  <WorkspaceShell title="Work" subtitle="Selected data engineering and analytics projects." onBack={onBack}>
    <div className="grid gap-4 md:grid-cols-2">
      {PROJECTS.map((p) => (
        <a key={p.id} href={p.github} target="_blank" rel="noreferrer"
          onMouseMove={useTilt()}
          className="k-tile p-6 flex flex-col group">
          <div className="flex items-center justify-between mb-3">
            <span className="k-mono text-[10.5px] uppercase tracking-[0.22em]" style={{ color: "var(--k-cyan)" }}>{p.index} · {p.type}</span>
            <span className="k-mono text-[10.5px] text-[hsl(220_10%_60%)]">{p.year}</span>
          </div>
          <h3 className="k-display text-2xl font-bold leading-tight">{p.title}</h3>
          <p className="k-body text-[13.5px] text-[hsl(220_10%_78%)] mt-2 leading-relaxed">{p.long}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => <span key={t} className="k-chip">{t}</span>)}
          </div>
          <div className="mt-4 pt-3 border-t border-[hsl(220_12%_18%)] flex items-center justify-between k-mono text-[10.5px]">
            <span className="text-[hsl(220_10%_65%)]">{p.impact}</span>
            <span style={{ color: "var(--k-cyan)" }} className="group-hover:translate-x-1 transition-transform inline-block">Open ↗</span>
          </div>
        </a>
      ))}
    </div>
  </WorkspaceShell>
);

const SystemsWorkspace = ({ onBack }: { onBack: () => void }) => (
  <WorkspaceShell title="Systems" subtitle="Instruments and stacks in active use." onBack={onBack}>
    <div className="grid md:grid-cols-2 gap-4">
      {SKILL_GROUPS.map((g) => (
        <div key={g.title} className="k-tile-flat p-5">
          <div className="k-mono text-[10.5px] uppercase tracking-[0.22em]" style={{ color: "var(--k-cyan)" }}>{g.title}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {g.skills.map((s) => <span key={s} className="k-chip">{s}</span>)}
          </div>
        </div>
      ))}
    </div>
  </WorkspaceShell>
);

const ServicesWorkspace = ({ onBack }: { onBack: () => void }) => {
  const cats = Array.from(new Set(SERVICES.map((s) => s.cat)));
  return (
    <WorkspaceShell title="Services" subtitle="Engagement types I take on." onBack={onBack}>
      <div className="space-y-8">
        {cats.map((c) => (
          <div key={c}>
            <div className="k-mono text-[10.5px] uppercase tracking-[0.22em] mb-3" style={{ color: "var(--k-violet)" }}>{c}</div>
            <div className="grid md:grid-cols-2 gap-4">
              {SERVICES.filter((s) => s.cat === c).map((s) => (
                <div key={s.title} className="k-tile-flat p-5">
                  <div className="k-display text-lg font-semibold">{s.title}</div>
                  <p className="k-body text-[13px] text-[hsl(220_10%_78%)] mt-2 leading-relaxed">{s.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.tools.map((t) => <span key={t} className="k-chip">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </WorkspaceShell>
  );
};

const ActivityWorkspace = ({ onBack }: { onBack: () => void }) => (
  <WorkspaceShell title="Activity" subtitle="Chronological log of roles, programs, and credentials." onBack={onBack}>
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="k-mono text-[10.5px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--k-cyan)" }}>experience</div>
        <ol className="relative border-l border-[hsl(220_12%_22%)] pl-6 space-y-6">
          {EXPERIENCE.map((e, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[27px] top-1.5 w-2.5 h-2.5 rounded-full" style={{ background: "var(--k-cyan)", boxShadow: "0 0 10px var(--k-cyan)" }} />
              <div className="k-mono text-[10.5px] text-[hsl(220_10%_65%)]">{e.period} · {e.where}</div>
              <div className="k-display text-[17px] font-semibold mt-0.5">{e.role}</div>
              <div className="k-mono text-[11px] text-[hsl(220_10%_75%)]">{e.org}</div>
              <ul className="mt-2 space-y-1 k-body text-[13px] text-[hsl(220_10%_78%)]">
                {e.bullets.map((b, j) => <li key={j} className="leading-snug">· {b}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <div className="k-mono text-[10.5px] uppercase tracking-[0.22em] mb-4" style={{ color: "var(--k-violet)" }}>credentials</div>
        <ol className="space-y-3">
          {CERTS.map((c, i) => (
            <li key={c.title} className="k-tile-flat px-4 py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="k-display text-[14.5px] font-semibold truncate">{c.title}</div>
                <div className="k-mono text-[10.5px] text-[hsl(220_10%_65%)] truncate">{c.issuer}</div>
              </div>
              <span className="k-chip shrink-0" style={{
                color: c.status === "Completed" ? "var(--k-lime)" : "var(--k-amber)",
                borderColor: c.status === "Completed" ? "hsl(140 65% 55% / 0.4)" : "hsl(38 92% 60% / 0.4)",
              }}>{c.status}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </WorkspaceShell>
);

const ContactWorkspace = ({ onBack }: { onBack: () => void }) => (
  <WorkspaceShell title="Contact" subtitle="Quick command panel — write, call, or connect." onBack={onBack}>
    <div className="grid md:grid-cols-3 gap-4">
      {[
        { label: "email", value: IDENTITY.email, href: `mailto:${IDENTITY.email}`, tone: "var(--k-cyan)" },
        { label: "phone", value: IDENTITY.phone, href: `tel:${IDENTITY.phone.replace(/\s/g, "")}`, tone: "var(--k-violet)" },
        { label: "linkedin", value: "linkedin.com/in/mohammed-01-salah", href: IDENTITY.linkedin, tone: "var(--k-amber)" },
        { label: "github", value: "github.com/MohammedAhmed-01", href: IDENTITY.github, tone: "var(--k-lime)" },
        { label: "curriculum", value: "Download CV.pdf", href: IDENTITY.cv, tone: "var(--k-cyan)" },
        { label: "location", value: IDENTITY.location, href: "#", tone: "var(--k-violet)" },
      ].map((c) => (
        <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
          onMouseMove={useTilt()}
          className="k-tile p-5 block">
          <div className="k-mono text-[10.5px] uppercase tracking-[0.22em]" style={{ color: c.tone }}>/{c.label}</div>
          <div className="k-display text-lg font-semibold mt-2 break-all">{c.value}</div>
          <div className="mt-4 k-mono text-[10.5px] text-[hsl(220_10%_65%)]">tap to open ↗</div>
        </a>
      ))}
    </div>
  </WorkspaceShell>
);

/* ─── Home dashboard ───────────────────────────────────── */

const HomeDashboard = ({ open }: { open: (id: WorkspaceId) => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
    className="min-h-screen pt-24 pb-24 px-4 md:px-8"
  >
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="k-mono text-[10.5px] uppercase tracking-[0.24em] text-[hsl(220_10%_65%)]">/home · dashboard</div>
          <h1 className="k-display text-2xl font-semibold mt-1">Good afternoon. <span className="text-[hsl(220_10%_60%)]">Here's what's running.</span></h1>
        </div>
        <span className="k-chip"><span className="k-dot" /> 7 workspaces</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-12 md:auto-rows-[72px] gap-4">
        <Tile span="2x2" label="/identity" onClick={() => open("about")}><IdentityTile /></Tile>
        <Tile span="3x2" label="/prompt" interactive={false}><TypingTile /></Tile>
        <Tile span="1x2" label="/uptime" interactive={false}><MetricTile label="/uptime" value="99.98%" sub="last 30 days" tone="lime" /></Tile>

        <Tile span="2x2" label="/latest" onClick={() => open("work")}><LatestProjectTile onClick={() => open("work")} /></Tile>
        <Tile span="2x2" label="/systems" onClick={() => open("systems")}><RadarTile /></Tile>
        <Tile span="2x2" label="/about" onClick={() => open("about")}><AboutTile onClick={() => open("about")} /></Tile>

        <Tile span="1x2" interactive={false}><MetricTile label="/pipelines" value={String(PROJECTS.length)} sub="shipped this year" tone="cyan" /></Tile>
        <Tile span="1x2" interactive={false}><MetricTile label="/credentials" value={String(CERTS.filter(c => c.status === "Completed").length)} sub="verified" tone="violet" /></Tile>
        <Tile span="2x2" label="/now_playing" interactive={false}><NowTile /></Tile>
        <Tile span="2x2" label="/quick_action" onClick={() => open("contact")}>
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="k-display font-bold text-2xl leading-tight">Let's ship a pipeline together.</div>
              <p className="k-body text-[13px] text-[hsl(220_10%_78%)] mt-2">Data engineering, BI, analytics — open for engagements.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="k-chip" style={{ background: "hsl(174 82% 55% / 0.15)", borderColor: "hsl(174 82% 55% / 0.4)", color: "var(--k-cyan)" }}>Open workspace →</span>
              <a href={`mailto:${IDENTITY.email}`} className="k-mono text-[10.5px] text-[hsl(220_10%_70%)] hover:text-white" onClick={(e) => e.stopPropagation()}>write ↗</a>
            </div>
          </div>
        </Tile>
      </div>
    </div>
  </motion.div>
);

/* ─── Root ─────────────────────────────────────────────── */

export const KineticLayout = () => {
  const [ws, setWs] = useState<WorkspaceId>("home");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "h") setWs("home");
      if (e.key.toLowerCase() === "a") setWs("about");
      if (e.key.toLowerCase() === "w") setWs("work");
      if (e.key.toLowerCase() === "s") setWs("systems");
      if (e.key.toLowerCase() === "v") setWs("services");
      if (e.key.toLowerCase() === "l") setWs("activity");
      if (e.key.toLowerCase() === "c") setWs("contact");
      if (e.key === "Escape") setWs("home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="kinetic-root min-h-screen relative overflow-x-hidden" style={{ background: "var(--k-bg)" }}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none -z-10 k-scanline" />
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-40 k-dashed-frame" />
      <div className="fixed -top-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none -z-10" style={{ background: "radial-gradient(circle, hsl(174 82% 55% / 0.1), transparent 60%)" }} />
      <div className="fixed -bottom-40 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none -z-10" style={{ background: "radial-gradient(circle, hsl(268 82% 68% / 0.09), transparent 60%)" }} />

      <CommandBar onOpen={setWs} onHome={() => setWs("home")} />

      <AnimatePresence mode="wait">
        {ws === "home" && <motion.div key="home"><HomeDashboard open={setWs} /></motion.div>}
        {ws === "about" && <motion.div key="about"><AboutWorkspace onBack={() => setWs("home")} /></motion.div>}
        {ws === "work" && <motion.div key="work"><WorkWorkspace onBack={() => setWs("home")} /></motion.div>}
        {ws === "systems" && <motion.div key="systems"><SystemsWorkspace onBack={() => setWs("home")} /></motion.div>}
        {ws === "services" && <motion.div key="services"><ServicesWorkspace onBack={() => setWs("home")} /></motion.div>}
        {ws === "activity" && <motion.div key="activity"><ActivityWorkspace onBack={() => setWs("home")} /></motion.div>}
        {ws === "contact" && <motion.div key="contact"><ContactWorkspace onBack={() => setWs("home")} /></motion.div>}
      </AnimatePresence>

      <StatusStrip active={ws} />
    </div>
  );
};

export default KineticLayout;
