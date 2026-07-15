/**
 * EDITORIAL BROADSHEET
 * Luxury print magazine — cream stock, oxblood + brass, Fraunces serif.
 * Horizontal snap-scrolling "spreads" on desktop (each 100vw wide),
 * falls back to vertical on mobile. Nav is a running head + page indicator.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import mohammedPhoto from "@/assets/mohammed-photo.jpeg";
import {
  ABOUT,
  CERTS,
  EXPERIENCE,
  IDENTITY,
  PROJECTS,
  SKILL_GROUPS,
} from "@/content/portfolio";

const SPREADS = ["Cover", "Feature", "Portfolio", "Works", "Practice", "Archive", "Colophon"];

const useIsDesktop = () => {
  const [d, setD] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 900px)");
    const h = () => setD(m.matches);
    h();
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return d;
};

/* Wheel → horizontal on desktop */
const useHorizontalWheel = (ref: React.RefObject<HTMLDivElement>, enabled: boolean) => {
  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      e.preventDefault();
      el.scrollBy({ left: e.deltaY, behavior: "auto" });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [ref, enabled]);
};

const Spread = ({ children, num, name }: { children: React.ReactNode; num: number; name: string }) => {
  const r = useRef<HTMLDivElement>(null);
  const inView = useInView(r, { amount: 0.4 });
  return (
    <section
      ref={r}
      data-spread={num}
      data-name={name}
      className="ed-spread relative shrink-0 w-full md:w-screen h-auto md:h-screen snap-start overflow-hidden px-8 md:px-20 py-16 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, filter: "blur(6px)" }}
        animate={inView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0.6, filter: "blur(2px)" }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </section>
  );
};

/* ─── Spread 1 · Cover ─────────────────────────────────── */
const Cover = () => (
  <div className="grid grid-cols-12 gap-8 h-full items-end">
    <div className="col-span-12 md:col-span-4 flex flex-col justify-between h-full">
      <div>
        <div className="ed-smallcaps">Issue Nº 01 · Vol. MMXXVI</div>
        <div className="ed-caption mt-2">A biannual monograph of data engineering & analytics craft.</div>
      </div>
      <div className="hidden md:block">
        <div className="ed-smallcaps">Cover story</div>
        <div className="ed-serif italic text-[18px] mt-2 leading-snug text-[color:var(--ed-ink-soft)]">
          "On building pipelines that survive contact with a boardroom."
        </div>
      </div>
    </div>
    <div className="col-span-12 md:col-span-8">
      <h1 className="ed-headline text-[14vw] md:text-[10.5vw] text-[color:var(--ed-ink)]">
        Mohammed<br />
        <em className="ed-serif italic font-light text-[color:var(--ed-oxblood)]">Salah</em>
      </h1>
      <div className="mt-6 flex items-baseline gap-6 border-t border-[color:var(--ed-hair)] pt-5">
        <span className="ed-smallcaps">The Practice</span>
        <span className="ed-serif italic text-[22px] text-[color:var(--ed-ink)]">Data Engineer & Analyst</span>
      </div>
    </div>
  </div>
);

/* ─── Spread 2 · Feature (About) ───────────────────────── */
const Feature = () => (
  <div className="h-full grid grid-cols-12 gap-10 items-start pt-6">
    <aside className="col-span-12 md:col-span-3 md:sticky md:top-24">
      <div className="ed-smallcaps">Feature</div>
      <div className="ed-serif italic text-[26px] mt-3 leading-tight text-[color:var(--ed-oxblood)]">
        "{ABOUT.headline}"
      </div>
      <div className="mt-6 border-l-2 border-[color:var(--ed-brass)] pl-4 space-y-3">
        {ABOUT.facts.map((f) => (
          <div key={f.k}>
            <div className="ed-smallcaps">{f.k}</div>
            <div className="ed-serif text-[15px] leading-tight mt-0.5">{f.v}</div>
          </div>
        ))}
      </div>
    </aside>
    <article className="col-span-12 md:col-span-9">
      <div className="ed-smallcaps mb-3">By the desk</div>
      <h2 className="ed-headline text-[7vw] md:text-[4.2vw] mb-8">
        A monograph on the <em className="italic text-[color:var(--ed-oxblood)]">discipline</em> of pipelines.
      </h2>
      <div className="ed-runningtext ed-drop max-w-[68ch]">
        {ABOUT.paragraphs[0]}
      </div>
      <div className="mt-6 ed-runningtext md:ed-columns-2 max-w-[95%]">
        <p>{ABOUT.paragraphs[1]}</p>
        <p className="mt-4">{ABOUT.paragraphs[2]}</p>
      </div>
      <figure className="mt-10 border-t border-[color:var(--ed-hair)] pt-5">
        <blockquote className="ed-headline text-[3vw] md:text-[2.1vw] text-[color:var(--ed-oxblood)] italic leading-tight max-w-3xl">
          "Reliability is a feature. Data quality is the product."
        </blockquote>
        <figcaption className="ed-caption mt-3">— Marginalia from the practice</figcaption>
      </figure>
    </article>
  </div>
);

/* ─── Spread 3 · Portfolio index ───────────────────────── */
const PortfolioIndex = () => (
  <div className="h-full grid grid-cols-12 gap-10 items-start">
    <div className="col-span-12 md:col-span-5 md:sticky md:top-24">
      <div className="ed-smallcaps">Portfolio</div>
      <h2 className="ed-headline text-[10vw] md:text-[6vw] mt-2 leading-[0.95]">
        Selected<br />
        <em className="italic text-[color:var(--ed-oxblood)]">works</em>
      </h2>
      <p className="ed-runningtext mt-6 max-w-md">
        A curated index of end-to-end data engineering and analytics projects. Turn the page for full features.
      </p>
    </div>
    <ol className="col-span-12 md:col-span-7 divide-y divide-[color:var(--ed-hair)] border-y border-[color:var(--ed-hair)]">
      {PROJECTS.map((p) => (
        <li key={p.id} className="py-5 grid grid-cols-12 gap-4 items-baseline group">
          <span className="col-span-2 ed-serif italic text-[color:var(--ed-oxblood)] text-2xl">{p.index}</span>
          <div className="col-span-9">
            <div className="ed-headline text-[22px] md:text-[26px] leading-tight">{p.title}</div>
            <div className="ed-caption mt-1">{p.type} · {p.year} · {p.impact}</div>
          </div>
          <a href={p.github} target="_blank" rel="noreferrer"
            className="col-span-1 text-right ed-smallcaps text-[color:var(--ed-oxblood)] group-hover:text-[color:var(--ed-ink)] transition-colors">↗</a>
        </li>
      ))}
    </ol>
  </div>
);

/* ─── Spreads 4 · Individual project features (one per project) ── */
const ProjectSpread = ({ p, tone }: { p: typeof PROJECTS[number]; tone: "left" | "right" }) => (
  <div className="h-full grid grid-cols-12 gap-10 items-stretch">
    <div className={`col-span-12 md:col-span-6 ${tone === "right" ? "md:order-2" : ""} flex flex-col justify-between`}>
      <div>
        <div className="ed-smallcaps">Portfolio · {p.index}</div>
        <h2 className="ed-headline text-[8vw] md:text-[4.4vw] leading-[0.95] mt-2">
          {p.title.split("—")[0]}
        </h2>
        {p.title.includes("—") && (
          <div className="ed-serif italic text-[color:var(--ed-oxblood)] text-2xl mt-2">— {p.title.split("—")[1].trim()}</div>
        )}
        <p className="ed-runningtext mt-6 max-w-[52ch]">{p.long}</p>
      </div>
      <div className="mt-8 border-t border-[color:var(--ed-hair)] pt-4 flex flex-wrap gap-x-6 gap-y-2">
        {p.tags.map((t) => (
          <span key={t} className="ed-smallcaps text-[color:var(--ed-ink-soft)]">{t}</span>
        ))}
      </div>
    </div>
    <div className={`col-span-12 md:col-span-6 ${tone === "right" ? "md:order-1" : ""} relative`}>
      <div className="h-full min-h-[280px] relative border border-[color:var(--ed-hair)] overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, hsl(6 55% 32% / 0.12), hsl(38 55% 42% / 0.14))",
        }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="ed-headline text-[26vw] md:text-[14vw] italic text-[color:var(--ed-oxblood)] opacity-25">{p.index}</div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="ed-caption max-w-[70%]">{p.impact}</div>
          <a href={p.github} target="_blank" rel="noreferrer" className="ed-smallcaps text-[color:var(--ed-oxblood)]">Read on GitHub ↗</a>
        </div>
      </div>
    </div>
  </div>
);

/* ─── Spread 5 · Practice (Skills + Experience woven) ──── */
const Practice = () => (
  <div className="h-full grid grid-cols-12 gap-10 items-start">
    <div className="col-span-12 md:col-span-5">
      <div className="ed-smallcaps">Instruments</div>
      <h2 className="ed-headline text-[9vw] md:text-[5.2vw] mt-2 leading-[0.95]">
        Tools of the <em className="italic text-[color:var(--ed-oxblood)]">trade</em>
      </h2>
      <div className="mt-6 space-y-4">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className="grid grid-cols-12 gap-3 border-b border-[color:var(--ed-hair)] pb-2">
            <div className="col-span-4 ed-smallcaps pt-1">{g.title}</div>
            <div className="col-span-8 ed-serif text-[15px] leading-snug text-[color:var(--ed-ink)]">
              {g.skills.join(" · ")}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="col-span-12 md:col-span-7">
      <div className="ed-smallcaps">Chronology</div>
      <h2 className="ed-headline text-[9vw] md:text-[5.2vw] mt-2 leading-[0.95]">
        A brief <em className="italic text-[color:var(--ed-oxblood)]">résumé</em>
      </h2>
      <ol className="mt-6 space-y-6">
        {EXPERIENCE.map((e, i) => (
          <li key={i} className="grid grid-cols-12 gap-4">
            <div className="col-span-3 ed-smallcaps pt-1">{e.period}</div>
            <div className="col-span-9">
              <div className="ed-headline text-[22px] leading-tight">{e.role}</div>
              <div className="ed-caption mt-0.5">{e.org} — {e.where}</div>
              <p className="ed-runningtext text-[14px] mt-2 leading-[1.6]">
                {e.bullets.slice(0, 2).join(". ") + "."}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

/* ─── Spread 6 · Archive (certifications) ────────────── */
const Archive = () => (
  <div className="h-full grid grid-cols-12 gap-10 items-start">
    <div className="col-span-12 md:col-span-4">
      <div className="ed-smallcaps">Archive</div>
      <h2 className="ed-headline text-[10vw] md:text-[6vw] mt-2 leading-[0.95]">
        <em className="italic text-[color:var(--ed-oxblood)]">Credentials</em>
      </h2>
      <p className="ed-runningtext mt-6 max-w-md">
        A record of programs completed and currently underway — from IBM's professional certificate to the ITI business intelligence track.
      </p>
    </div>
    <ol className="col-span-12 md:col-span-8 divide-y divide-[color:var(--ed-hair)] border-y border-[color:var(--ed-hair)]">
      {CERTS.map((c, i) => (
        <li key={c.title} className="py-4 grid grid-cols-12 gap-3">
          <span className="col-span-1 ed-serif italic text-[color:var(--ed-oxblood)]">{String(i + 1).padStart(2, "0")}</span>
          <div className="col-span-9">
            <div className="ed-headline text-[18px] leading-tight">{c.title}</div>
            <div className="ed-caption mt-0.5">{c.issuer}</div>
          </div>
          <div className="col-span-2 text-right ed-smallcaps"
            style={{ color: c.status === "Completed" ? "var(--ed-brass)" : "var(--ed-oxblood)" }}>
            {c.status}
          </div>
        </li>
      ))}
    </ol>
  </div>
);

/* ─── Spread 7 · Colophon (Contact) ────────────────────── */
const Colophon = () => (
  <div className="h-full grid grid-cols-12 gap-10 items-end">
    <div className="col-span-12 md:col-span-7">
      <div className="ed-smallcaps">Colophon</div>
      <h2 className="ed-headline text-[10vw] md:text-[7vw] mt-2 leading-[0.9]">
        Correspondence,<br />
        <em className="italic text-[color:var(--ed-oxblood)]">respectfully invited.</em>
      </h2>
      <p className="ed-runningtext mt-6 max-w-[52ch]">
        For collaboration on data engineering, analytics, or business intelligence engagements, the desk keeps regular office hours and responds within one working day.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <a href={`mailto:${IDENTITY.email}`}
          className="inline-flex items-center gap-3 px-6 py-3 bg-[color:var(--ed-oxblood)] text-[color:var(--ed-cream)] rounded-full ed-serif italic text-[17px] hover:bg-[color:var(--ed-ink)] transition-colors">
          Write to the desk ↗
        </a>
        <a href={IDENTITY.cv} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 ed-smallcaps text-[color:var(--ed-ink)] border-b border-[color:var(--ed-ink)] pb-0.5 hover:text-[color:var(--ed-oxblood)] hover:border-[color:var(--ed-oxblood)] transition-colors">
          Curriculum Vitae (PDF)
        </a>
      </div>
    </div>
    <aside className="col-span-12 md:col-span-5 md:pl-10 md:border-l border-[color:var(--ed-hair)]">
      <dl className="space-y-4">
        {[
          ["Correspondence", IDENTITY.email],
          ["Voice", IDENTITY.phone],
          ["LinkedIn", "linkedin.com/in/mohammed-01-salah"],
          ["Github", "github.com/MohammedAhmed-01"],
          ["Studio", `${IDENTITY.location}`],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="ed-smallcaps">{k}</dt>
            <dd className="ed-serif text-[17px] mt-0.5">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="ed-caption mt-8 border-t border-[color:var(--ed-hair)] pt-3">
        Set in Fraunces & Inter Tight. Printed in Cairo. © {new Date().getFullYear()} M. Salah.
      </div>
    </aside>
  </div>
);

export const EditorialLayout = () => {
  const isDesktop = useIsDesktop();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  useHorizontalWheel(scrollerRef, isDesktop);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !isDesktop) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const n = Number((e.target as HTMLElement).dataset.spread);
            if (!Number.isNaN(n)) setCurrent(n);
          }
        });
      },
      { root: el, threshold: 0.55 }
    );
    el.querySelectorAll<HTMLElement>("[data-spread]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [isDesktop]);

  useEffect(() => {
    if (!isDesktop) return;
    const el = scrollerRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") el.scrollBy({ left: window.innerWidth, behavior: "smooth" });
      if (e.key === "ArrowLeft") el.scrollBy({ left: -window.innerWidth, behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isDesktop]);

  const total = 4 + PROJECTS.length; // cover, feature, portfolio-index, N projects, practice, archive, colophon
  const totalSpreads = 3 + PROJECTS.length + 3; // more accurate

  const goto = (delta: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: delta * window.innerWidth, behavior: "smooth" });
  };

  return (
    <div className="ed-paper ed-grain relative min-h-screen text-[color:var(--ed-ink)]">
      {/* Running head */}
      <header className="fixed top-0 left-0 right-0 z-40 px-8 md:px-20 py-4 flex items-center justify-between border-b border-[color:var(--ed-hair)] bg-[color:var(--ed-cream)]/85 backdrop-blur">
        <div className="flex items-baseline gap-4">
          <div className="ed-headline text-[20px] italic">M<span className="text-[color:var(--ed-oxblood)]">.</span>Salah</div>
          <div className="ed-smallcaps hidden sm:block">Issue Nº 01 · MMXXVI</div>
        </div>
        <div className="ed-caption hidden md:block">A monograph of data engineering & analytics</div>
        <a href={`mailto:${IDENTITY.email}`} className="ed-smallcaps text-[color:var(--ed-oxblood)] hover:text-[color:var(--ed-ink)]">Correspond ↗</a>
      </header>

      {/* Page indicator + arrows (desktop) */}
      {isDesktop && (
        <>
          <div className="fixed bottom-6 right-8 z-40 ed-serif italic text-[16px] text-[color:var(--ed-ink-soft)] bg-[color:var(--ed-cream)]/85 backdrop-blur px-4 py-2 rounded-full border border-[color:var(--ed-hair)]">
            p. {String(current).padStart(2, "0")} <span className="opacity-50">/ {String(totalSpreads).padStart(2, "0")}</span>
          </div>
          <button onClick={() => goto(-1)} className="fixed bottom-6 left-8 z-40 w-10 h-10 rounded-full border border-[color:var(--ed-ink)] text-[color:var(--ed-ink)] hover:bg-[color:var(--ed-oxblood)] hover:text-[color:var(--ed-cream)] hover:border-[color:var(--ed-oxblood)] transition-colors ed-serif italic">‹</button>
          <button onClick={() => goto(1)} className="fixed bottom-6 left-20 z-40 w-10 h-10 rounded-full border border-[color:var(--ed-ink)] text-[color:var(--ed-ink)] hover:bg-[color:var(--ed-oxblood)] hover:text-[color:var(--ed-cream)] hover:border-[color:var(--ed-oxblood)] transition-colors ed-serif italic">›</button>
        </>
      )}

      <div
        ref={scrollerRef}
        className={`pt-16 ${isDesktop ? "h-screen overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex" : "flex flex-col"}`}
        style={isDesktop ? { scrollbarWidth: "none" } : undefined}
      >
        <Spread num={1} name="Cover"><Cover /></Spread>
        <Spread num={2} name="Feature"><Feature /></Spread>
        <Spread num={3} name="Portfolio"><PortfolioIndex /></Spread>
        {PROJECTS.map((p, i) => (
          <Spread key={p.id} num={4 + i} name={`Work ${p.index}`}>
            <ProjectSpread p={p} tone={i % 2 === 0 ? "left" : "right"} />
          </Spread>
        ))}
        <Spread num={4 + PROJECTS.length} name="Practice"><Practice /></Spread>
        <Spread num={5 + PROJECTS.length} name="Archive"><Archive /></Spread>
        <Spread num={6 + PROJECTS.length} name="Colophon"><Colophon /></Spread>
      </div>
    </div>
  );
};

export default EditorialLayout;
