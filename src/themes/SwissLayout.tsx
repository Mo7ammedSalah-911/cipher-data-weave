/**
 * SWISS TERMINAL
 * Institutional data-lab meets Bloomberg terminal.
 * - Fixed left rail with numbered index + live clock + status
 * - Main column: strict grid, hairline dividers, small caps labels,
 *   tabular figures, no gradients, no shadow, no rounded corners.
 * - Sections rebuilt as: Manifest / Practice / Systems (skills) /
 *   Ledger (projects) / Chronology (experience) / Dispatch (contact)
 */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ABOUT,
  CERTS,
  EXPERIENCE,
  IDENTITY,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
} from "@/content/portfolio";

const SECTIONS = [
  { id: "manifest", num: "01", label: "Manifest" },
  { id: "practice", num: "02", label: "Practice" },
  { id: "chronology", num: "03", label: "Chronology" },
  { id: "ledger", num: "04", label: "Ledger" },
  { id: "systems", num: "05", label: "Systems" },
  { id: "services", num: "06", label: "Services" },
  { id: "credentials", num: "07", label: "Credentials" },
  { id: "dispatch", num: "08", label: "Dispatch" },
];

const useClock = () => {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  return t.toISOString().replace("T", " ").slice(0, 19) + " UTC";
};

const useActiveSection = () => {
  const [id, setId] = useState(SECTIONS[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setId(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return id;
};

const Rail = () => {
  const clock = useClock();
  const active = useActiveSection();
  return (
    <aside className="hidden lg:flex fixed top-0 left-0 h-screen w-[240px] flex-col justify-between border-r border-[color:var(--sw-rule)] bg-[color:var(--sw-paper)] z-40 px-6 py-8">
      <div>
        <div className="mb-8">
          <div className="sw-mono text-[10px] tracking-[0.28em] uppercase text-[hsl(0_0%_36%)]">
            Document
          </div>
          <div className="mt-1 sw-display text-lg leading-tight text-[color:var(--sw-ink)]">
            M. Salah <span className="text-[color:var(--sw-red)]">/</span>{" "}
            <span className="text-[hsl(0_0%_28%)]">2026</span>
          </div>
        </div>

        <div className="sw-mono text-[10px] tracking-[0.28em] uppercase text-[hsl(0_0%_36%)] mb-3">
          Contents
        </div>
        <nav>
          <ul className="space-y-[2px]">
            {SECTIONS.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex items-center gap-3 py-1.5 text-[13px]"
                  >
                    <span
                      className="sw-numeral text-[11px] w-8 shrink-0"
                      style={{ color: on ? "var(--sw-red)" : "hsl(0 0% 45%)" }}
                    >
                      {s.num}
                    </span>
                    <span
                      className="w-2 h-2 shrink-0 transition-colors"
                      style={{
                        background: on ? "var(--sw-red)" : "transparent",
                        border: on ? "0" : "1px solid hsl(0 0% 55%)",
                      }}
                    />
                    <span
                      className="uppercase tracking-[0.16em] text-[11px] transition-colors"
                      style={{
                        color: on ? "var(--sw-ink)" : "hsl(0 0% 30%)",
                        fontWeight: on ? 700 : 500,
                      }}
                    >
                      {s.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="border-t border-[color:var(--sw-rule)] pt-4 space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[color:var(--sw-red)] k-blink" />
          <span className="sw-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(0_0%_28%)]">Signal live</span>
        </div>
        <div className="sw-mono text-[10px] text-[hsl(0_0%_36%)] tabular-nums">{clock}</div>
        <div className="sw-mono text-[10px] text-[hsl(0_0%_36%)]">30°01′N · 31°12′E</div>
      </div>
    </aside>
  );
};

/* ─── Sections ─────────────────────────────────────────────────── */

const Manifest = () => (
  <section id="manifest" className="pt-16 lg:pt-24 pb-24 border-b border-[color:var(--sw-rule)]">
    {/* Document header */}
    <div className="grid grid-cols-12 gap-6 sw-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(0_0%_35%)] pb-6 border-b border-[color:var(--sw-rule-thin)] mb-14">
      <div className="col-span-6 md:col-span-3"><span className="text-[color:var(--sw-red)]">§</span> Manifest 01</div>
      <div className="col-span-6 md:col-span-3">Rev · 2026.01</div>
      <div className="col-span-6 md:col-span-3 hidden md:block">Class · Public</div>
      <div className="col-span-6 md:col-span-3 hidden md:block text-right">Sheet 01 / 08</div>
    </div>

    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-9">
        <div className="sw-label">Practitioner</div>
        <h1 className="sw-display text-[clamp(56px,10vw,148px)] leading-[0.9] mt-2 text-[color:var(--sw-ink)]">
          Mohammed<br />
          Salah<span className="text-[color:var(--sw-red)]">.</span>
        </h1>
        <div className="mt-6 sw-display text-2xl md:text-3xl text-[hsl(0_0%_20%)] max-w-3xl">
          {IDENTITY.role}
          <span className="sw-caret" />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-3 lg:pl-8 lg:border-l border-[color:var(--sw-rule-thin)]">
        <dl className="space-y-4 text-sm">
          {[
            ["Based", IDENTITY.location],
            ["Coordinates", "30°01′N · 31°12′E"],
            ["Availability", "Open — data engineering & BI"],
            ["Response", "Within 24 hours"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="sw-label">{k}</dt>
              <dd className="sw-display text-[15px] mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>

    {/* Index of works */}
    <div className="mt-20 grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-3 sw-label">Index of works</div>
      <ol className="col-span-12 md:col-span-9 divide-y divide-[color:var(--sw-rule-thin)] border-y border-[color:var(--sw-rule-thin)]">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <a href="#ledger" className="grid grid-cols-12 gap-3 py-4 hover:bg-[hsl(40_15%_92%)] transition-colors">
              <span className="col-span-2 sw-numeral text-[color:var(--sw-red)]">{p.index}</span>
              <span className="col-span-7 sw-display">{p.title}</span>
              <span className="col-span-2 sw-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(0_0%_35%)]">{p.type}</span>
              <span className="col-span-1 sw-numeral text-right text-[hsl(0_0%_35%)]">{p.year}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Practice = () => (
  <section id="practice" className="py-24 border-b border-[color:var(--sw-rule)]">
    <div className="grid grid-cols-12 gap-6 mb-10">
      <div className="col-span-12 md:col-span-3 sw-label">02 · Practice</div>
      <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
        The full data lifecycle,<br />
        <span className="text-[color:var(--sw-red)]">engineered end-to-end.</span>
      </h2>
    </div>
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-8 md:col-start-4">
        <div className="columns-1 md:columns-2 gap-10 space-y-4 text-[15px] leading-[1.7]">
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "first-letter:sw-display first-letter:text-[54px] first-letter:float-left first-letter:leading-[0.9] first-letter:pr-2 first-letter:text-[color:var(--sw-red)]" : ""}>
              {p}
            </p>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 border-t border-[color:var(--sw-rule-thin)] pt-6">
          {ABOUT.facts.map((f) => (
            <div key={f.k}>
              <div className="sw-label">{f.k}</div>
              <div className="sw-display text-[14px] mt-1 leading-tight">{f.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Chronology = () => (
  <section id="chronology" className="py-24 border-b border-[color:var(--sw-rule)]">
    <div className="grid grid-cols-12 gap-6 mb-10">
      <div className="col-span-12 md:col-span-3 sw-label">03 · Chronology</div>
      <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
        Execution history<span className="text-[color:var(--sw-red)]">.</span>
      </h2>
    </div>
    <div className="grid grid-cols-12 gap-6 sw-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(0_0%_35%)] pb-3 border-b border-[color:var(--sw-rule)]">
      <div className="col-span-2">№</div>
      <div className="col-span-3">Period</div>
      <div className="col-span-4">Role</div>
      <div className="col-span-3">Stage</div>
    </div>
    {EXPERIENCE.map((e, i) => (
      <div key={i} className="grid grid-cols-12 gap-6 py-6 border-b border-[color:var(--sw-rule-thin)] items-start">
        <div className="col-span-2 sw-numeral text-[28px] text-[color:var(--sw-red)] leading-none">{String(i + 1).padStart(2, "0")}</div>
        <div className="col-span-3 sw-mono text-[12px] tabular-nums text-[hsl(0_0%_25%)]">{e.period}<div className="mt-1 text-[hsl(0_0%_45%)]">{e.where}</div></div>
        <div className="col-span-12 md:col-span-4 mt-3 md:mt-0">
          <div className="sw-display text-[18px]">{e.role}</div>
          <div className="sw-mono text-[11px] uppercase tracking-[0.16em] text-[hsl(0_0%_35%)] mt-0.5">{e.org}</div>
          <ul className="mt-3 space-y-1.5 text-[13.5px] leading-[1.55] text-[hsl(0_0%_22%)]">
            {e.bullets.map((b, j) => (
              <li key={j} className="flex gap-3">
                <span className="text-[color:var(--sw-red)] shrink-0">→</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-3 sw-mono text-[10px] uppercase tracking-[0.2em] text-[hsl(0_0%_25%)] hidden md:block">
          <div className="inline-block border border-[color:var(--sw-rule)] px-2 py-1">{e.stage}</div>
        </div>
      </div>
    ))}
  </section>
);

const Ledger = () => (
  <section id="ledger" className="py-24 border-b border-[color:var(--sw-rule)]">
    <div className="grid grid-cols-12 gap-6 mb-10">
      <div className="col-span-12 md:col-span-3 sw-label">04 · Ledger of works</div>
      <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
        Pipelines shipped<span className="text-[color:var(--sw-red)]">.</span>
      </h2>
    </div>
    <div className="grid grid-cols-12 gap-6 sw-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(0_0%_35%)] pb-3 border-b border-[color:var(--sw-rule)]">
      <div className="col-span-1">№</div>
      <div className="col-span-5">Title</div>
      <div className="col-span-2">Type</div>
      <div className="col-span-3">Stack</div>
      <div className="col-span-1 text-right">Year</div>
    </div>
    {PROJECTS.map((p) => (
      <a key={p.id} href={p.github} target="_blank" rel="noreferrer"
        className="grid grid-cols-12 gap-6 py-6 border-b border-[color:var(--sw-rule-thin)] hover:bg-[hsl(40_15%_92%)] transition-colors group">
        <div className="col-span-1 sw-numeral text-[color:var(--sw-red)] text-lg">{p.index}</div>
        <div className="col-span-11 md:col-span-5">
          <div className="sw-display text-[20px] leading-tight sw-link">{p.title}</div>
          <p className="mt-1 text-[13px] text-[hsl(0_0%_30%)] max-w-xl">{p.short}</p>
          <div className="mt-2 sw-mono text-[10.5px] uppercase tracking-[0.18em] text-[color:var(--sw-red)]">{p.impact}</div>
        </div>
        <div className="col-span-6 md:col-span-2 sw-mono text-[11px] uppercase tracking-[0.18em] text-[hsl(0_0%_25%)]">{p.type}</div>
        <div className="col-span-6 md:col-span-3 text-[12px] text-[hsl(0_0%_25%)]">{p.tags.slice(0, 4).join(" · ")}</div>
        <div className="col-span-12 md:col-span-1 sw-numeral text-right text-[hsl(0_0%_25%)]">{p.year}</div>
      </a>
    ))}
  </section>
);

const Systems = () => {
  // Capability matrix — rows: group, cols: proficiency bars
  return (
    <section id="systems" className="py-24 border-b border-[color:var(--sw-rule)]">
      <div className="grid grid-cols-12 gap-6 mb-10">
        <div className="col-span-12 md:col-span-3 sw-label">05 · Capability matrix</div>
        <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
          Systems in use<span className="text-[color:var(--sw-red)]">.</span>
        </h2>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="sw-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(0_0%_35%)]">
            <th className="text-left py-2 border-b border-[color:var(--sw-rule)] w-[36%]">Domain</th>
            <th className="text-left py-2 border-b border-[color:var(--sw-rule)]">Instruments</th>
          </tr>
        </thead>
        <tbody>
          {SKILL_GROUPS.map((g, i) => (
            <tr key={g.title} className="border-b border-[color:var(--sw-rule-thin)] align-top">
              <td className="py-4 pr-4">
                <div className="flex items-baseline gap-3">
                  <span className="sw-numeral text-[color:var(--sw-red)] text-sm">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sw-display text-[17px]">{g.title}</span>
                </div>
              </td>
              <td className="py-4">
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {g.skills.map((s) => (
                    <span key={s} className="text-[13px] text-[hsl(0_0%_18%)] border-b border-[color:var(--sw-rule)] pb-0.5">{s}</span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

const ServicesBlock = () => {
  const cats = Array.from(new Set(SERVICES.map((s) => s.cat)));
  return (
    <section id="services" className="py-24 border-b border-[color:var(--sw-rule)]">
      <div className="grid grid-cols-12 gap-6 mb-10">
        <div className="col-span-12 md:col-span-3 sw-label">06 · Services</div>
        <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
          Engagements<span className="text-[color:var(--sw-red)]">.</span>
        </h2>
      </div>
      <div className="space-y-10">
        {cats.map((c) => (
          <div key={c} className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-3 sw-mono text-[10.5px] uppercase tracking-[0.22em] text-[hsl(0_0%_30%)] border-t border-[color:var(--sw-rule)] pt-3">
              {c}
            </div>
            <div className="col-span-12 md:col-span-9 border-t border-[color:var(--sw-rule)] pt-3 grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {SERVICES.filter((s) => s.cat === c).map((s) => (
                <div key={s.title}>
                  <div className="sw-display text-[16px]">{s.title}</div>
                  <p className="text-[13px] text-[hsl(0_0%_25%)] mt-1 leading-relaxed">{s.desc}</p>
                  <div className="mt-2 sw-mono text-[10.5px] uppercase tracking-[0.18em] text-[color:var(--sw-red)]">{s.tools.join(" · ")}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Credentials = () => (
  <section id="credentials" className="py-24 border-b border-[color:var(--sw-rule)]">
    <div className="grid grid-cols-12 gap-6 mb-10">
      <div className="col-span-12 md:col-span-3 sw-label">07 · Credentials</div>
      <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
        Verified<span className="text-[color:var(--sw-red)]">.</span>
      </h2>
    </div>
    <div className="divide-y divide-[color:var(--sw-rule-thin)] border-y border-[color:var(--sw-rule)]">
      {CERTS.map((c, i) => (
        <div key={c.title} className="grid grid-cols-12 gap-4 py-4">
          <div className="col-span-1 sw-numeral text-[hsl(0_0%_35%)]">{String(i + 1).padStart(2, "0")}</div>
          <div className="col-span-7 sw-display text-[15px]">{c.title}</div>
          <div className="col-span-3 sw-mono text-[11px] uppercase tracking-[0.18em] text-[hsl(0_0%_30%)]">{c.issuer}</div>
          <div className="col-span-1 text-right">
            <span className={`sw-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 border`}
              style={{
                color: c.status === "Completed" ? "hsl(0 0% 6%)" : "var(--sw-red)",
                borderColor: c.status === "Completed" ? "hsl(0 0% 6%)" : "var(--sw-red)",
              }}>
              {c.status === "Completed" ? "✓" : "…"}
            </span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Dispatch = () => (
  <section id="dispatch" className="py-24">
    <div className="grid grid-cols-12 gap-6 mb-10">
      <div className="col-span-12 md:col-span-3 sw-label">08 · Dispatch</div>
      <h2 className="col-span-12 md:col-span-9 sw-display text-4xl md:text-6xl leading-[0.95]">
        Send a signal<span className="text-[color:var(--sw-red)]">.</span>
      </h2>
    </div>
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-3 sw-mono text-[11px] uppercase tracking-[0.2em] text-[hsl(0_0%_30%)]">
        <div>Priority · Standard</div>
        <div>Ack · 24h</div>
        <div>Class · Public</div>
      </div>
      <div className="col-span-12 md:col-span-9">
        <div className="border border-[color:var(--sw-rule)] p-6 bg-white">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <div className="sw-label">SMTP</div>
              <a href={`mailto:${IDENTITY.email}`} className="sw-display text-[18px] sw-link mt-1 block">{IDENTITY.email}</a>
            </div>
            <div>
              <div className="sw-label">Direct</div>
              <a href={`tel:${IDENTITY.phone.replace(/\s/g, "")}`} className="sw-display text-[18px] sw-link mt-1 block">{IDENTITY.phone}</a>
            </div>
            <div>
              <div className="sw-label">LinkedIn</div>
              <a href={IDENTITY.linkedin} target="_blank" rel="noreferrer" className="sw-display text-[15px] sw-link mt-1 block">linkedin.com/in/mohammed-01-salah</a>
            </div>
            <div>
              <div className="sw-label">GitHub</div>
              <a href={IDENTITY.github} target="_blank" rel="noreferrer" className="sw-display text-[15px] sw-link mt-1 block">github.com/MohammedAhmed-01</a>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-[color:var(--sw-rule-thin)]">
            <a href={`mailto:${IDENTITY.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[color:var(--sw-ink)] text-[color:var(--sw-paper)] sw-mono text-[11px] uppercase tracking-[0.22em] hover:bg-[color:var(--sw-red)] transition-colors">
              → Transmit
            </a>
            <a href={IDENTITY.cv} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[color:var(--sw-ink)] sw-mono text-[11px] uppercase tracking-[0.22em] hover:bg-[color:var(--sw-ink)] hover:text-[color:var(--sw-paper)] transition-colors">
              Download CV.pdf
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-16 grid grid-cols-12 gap-6 sw-mono text-[10px] uppercase tracking-[0.24em] text-[hsl(0_0%_35%)] pt-6 border-t border-[color:var(--sw-rule)]">
      <div className="col-span-6 md:col-span-3">© {new Date().getFullYear()} M. Salah</div>
      <div className="col-span-6 md:col-span-3">Giza · Egypt</div>
      <div className="col-span-12 md:col-span-6 md:text-right">End of document — sheet 08 / 08</div>
    </div>
  </section>
);

export const SwissLayout = () => {
  return (
    <div className="swiss-root bg-[color:var(--sw-paper)] text-[color:var(--sw-ink)] min-h-screen">
      <Rail />
      {/* Mobile top strip */}
      <div className="lg:hidden sticky top-0 z-40 bg-[color:var(--sw-paper)] border-b border-[color:var(--sw-rule)] px-6 py-3 flex items-center justify-between">
        <div className="sw-display font-extrabold">M<span className="text-[color:var(--sw-red)]">.</span>Salah</div>
        <div className="sw-mono text-[10px] uppercase tracking-[0.22em] text-[hsl(0_0%_35%)]">Swiss Terminal</div>
      </div>

      <main className="lg:pl-[240px]">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
          className="max-w-[1240px] mx-auto px-6 lg:px-12"
        >
          <Manifest />
          <Practice />
          <Chronology />
          <Ledger />
          <Systems />
          <ServicesBlock />
          <Credentials />
          <Dispatch />
        </motion.div>
      </main>
    </div>
  );
};

export default SwissLayout;
