"use client";

import { useEffect, useRef, useState } from "react";
import { accounts, gazette, groups, projects, site } from "@/content/site";
import { useOS } from "@/components/os/store";

type Section = "front" | "pages" | "cases" | "wanted";
type Case = { caseNo: string; title: string; file: string };

const company = groups.find((g) => g.id === gazette.company)!;

/** Each newspaper page joined to its project app. Page 1 is the front page. */
const PAGES = gazette.pages.map((pg, i) => {
  const project = projects.find((p) => p.slug === pg.slug);
  if (!project) throw new Error(`Gazette page "${pg.slug}" has no matching project`);
  return { ...pg, project, number: i + 2, caseNo: String(i + 1).padStart(3, "0") };
});
type Page = (typeof PAGES)[number];

/** The typewritten case file: the page's facts, nothing added. */
const caseOf = (p: Page): Case => ({
  caseNo: p.caseNo,
  title: p.headline,
  file: [`Filed under: ${company.name}, ${company.role}.`, "", ...p.facts.map((f) => `— ${f}`)].join("\n"),
});

export default function Gazette() {
  const os = useOS();
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Section>("front");
  const [pageIdx, setPageIdx] = useState(0);
  const [dark, setDark] = useState(true);
  const [pos, setPos] = useState({ x: 300, y: 260 });
  const [open, setOpen] = useState<Case | null>(null);
  const [typed, setTyped] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) setDark(false); // phones: lights on by default
  }, []);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(open.file.length);
      return;
    }
    setTyped(0);
    const t = setInterval(() => setTyped((n) => (n >= open.file.length ? (clearInterval(t), n) : n + 2)), 22);
    return () => clearInterval(t);
  }, [open]);

  /** Switch section (and page), and bring the top of the paper into view. */
  const go = (next: Section, idx = pageIdx) => {
    setTab(next);
    setPageIdx(idx);
    root.current?.scrollIntoView({ block: "start" });
  };

  const lead = PAGES[0];
  const rest = PAGES.slice(1);
  const page = PAGES[pageIdx];

  return (
    <div
      ref={root}
      className="gz"
      onPointerMove={(e) => {
        if (!dark || !root.current) return;
        const r = root.current.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top + root.current.scrollTop });
      }}
    >
      <div className="gz-paper">
        <div className="gz-top"><span>Late city edition</span><span className="gz-extra">Extra! Extra!</span><span>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })} · Five cents</span></div>
        <h1 className="gz-mast">The {site.name} Gazette</h1>
        <nav className="gz-nav">
          {(["front", "pages", "cases", "wanted"] as const).map((t) => (
            <button key={t} className={tab === t ? "on" : ""} onClick={() => go(t)}>
              {t === "front" ? "Front page" : t === "pages" ? company.name : t === "cases" ? "Case files" : "Wanted"}
            </button>
          ))}
          <button className={`gz-lights ${dark ? "on" : ""}`} onClick={() => setDark(!dark)}>{dark ? "Lights on" : "Flashlight"}</button>
        </nav>

        {tab === "front" && (
          <div className="gz-front">
            <div className="gz-lead">
              <div className="gz-kicker">{company.name} · Lead story · Page {lead.number}</div>
              <h2 className="gz-h1">{lead.headline}</h2>
              <p className="gz-deck">{lead.deck}</p>
              <div className="gz-lead-row">
                <Figures page={lead} big />
                <div className="gz-lead-copy">
                  <div className="gz-caption">{lead.facts[1]}</div>
                  <p>{lead.facts[2]}</p>
                  <button className="gz-btn" onClick={() => go("pages", 0)}>Read the full story · page {lead.number} →</button>
                </div>
              </div>
            </div>
            <div className="gz-col">
              <div className="gz-label">Also in this edition</div>
              {rest.map((p, i) => (
                <button key={p.slug} className="gz-story" onClick={() => go("pages", i + 1)}>
                  <h3>{p.headline}</h3>
                  <p>{p.deck}</p>
                  <span className="gz-pageref">Page {p.number} →</span>
                </button>
              ))}
            </div>
            <div className="gz-col">
              <div className="gz-label">Detective’s notebook</div>
              <div className="gz-notebook"><div>Known skills:</div>{gazette.notebook.map((n) => <div key={n}>— {n}</div>)}</div>
              <div className="gz-weather">Weather: heavy rain, scattered refactors. Visibility: whatever your flashlight finds.</div>
              <button className="gz-wanted-mini" onClick={() => go("wanted")}>
                <b>Wanted</b>
                <span>Your next case. Inquire within →</span>
              </button>
            </div>
          </div>
        )}

        {tab === "pages" && (
          <article className="gz-page" aria-label={`Page ${page.number}: ${page.project.name}`}>
            <nav className="gz-pagebar" aria-label="Pages">
              {PAGES.map((p, i) => (
                <button key={p.slug} className={i === pageIdx ? "on" : ""} aria-current={i === pageIdx ? "page" : undefined} onClick={() => go("pages", i)}>
                  <b>P.{p.number}</b> {p.project.name}
                </button>
              ))}
            </nav>

            <div className="gz-kicker">The {company.name} files · Page {page.number} of {PAGES.length + 1}</div>
            <h2 className="gz-h1">{page.headline}</h2>
            <p className="gz-deck">{page.deck}</p>

            <div className="gz-page-grid">
              <div className="gz-page-main">
                <div className="gz-label">The report</div>
                <ol className="gz-facts">
                  {page.facts.map((f) => <li key={f}>{f}</li>)}
                </ol>
              </div>
              <aside className="gz-page-side">
                {page.figures.length > 0 && <Figures page={page} />}
                <div className="gz-evidence">
                  <div className="gz-label">Evidence · the stack</div>
                  <ul>{page.project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
                <div className="gz-filed">
                  Filed under {company.name}
                  <br />
                  {company.role} · {company.period}
                </div>
                <button className="gz-btn" onClick={() => setOpen(caseOf(page))}>Open the case file</button>
                <button className="gz-btn ghost" onClick={() => os.open(`project:${page.project.slug}`)}>Open the project app →</button>
              </aside>
            </div>

            <div className="gz-turn">
              <button className="gz-btn ghost" disabled={pageIdx === 0} onClick={() => go("pages", pageIdx - 1)}>‹ Previous page</button>
              <span>Page {page.number}</span>
              {pageIdx < PAGES.length - 1 ? (
                <button className="gz-btn ghost" onClick={() => go("pages", pageIdx + 1)}>Next page ›</button>
              ) : (
                <button className="gz-btn ghost" onClick={() => go("front")}>Back to the front ›</button>
              )}
            </div>
          </article>
        )}

        {tab === "cases" && (
          <div className="gz-board">
            {PAGES.map((p, i) => (
              <button key={p.slug} className="gz-polaroid" style={{ transform: `rotate(${[-3, 2, -1][i % 3]}deg)` }} onClick={() => setOpen(caseOf(p))}>
                <div className="halftone gz-pol-img"><span>{p.figures[0]?.value ?? p.project.name}</span></div>
                <div className="gz-type">CASE #{p.caseNo} · {p.project.name}</div>
                <b>{p.headline}</b>
              </button>
            ))}
            <p className="gz-board-hint">Every photo is evidence. Click one to open its file.</p>
          </div>
        )}

        {tab === "wanted" && (
          <div className="gz-wanted">
            <div className="gz-poster">
              <b>WANTED</b>
              <div className="halftone gz-poster-img" />
              <div className="gz-poster-name">{site.name}</div>
              <i>For designing and building things people remember</i>
              <div className="gz-reward">REWARD: YOUR NEXT GREAT PROJECT</div>
            </div>
            <div className="gz-telegram">
              <div className="gz-label">Send a telegram</div>
              <textarea aria-label="Your message" defaultValue="STOP. SAW YOUR WORK. STOP. LET’S TALK." />
              <a className="gz-btn" href={`mailto:${site.email}?subject=Telegram%20from%20your%20portfolio`} onClick={() => setSent(true)}>{sent ? "Telegram sent. Stop." : "Send telegram"}</a>
              <div className="gz-links"><a href={`mailto:${site.email}`}>Email</a><a href={accounts.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={accounts.githubUrl} target="_blank" rel="noreferrer">GitHub</a></div>
            </div>
          </div>
        )}
      </div>

      <div className="gz-rain" aria-hidden="true" />
      {dark && <div className="gz-dark" aria-hidden="true" style={{ background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, transparent 0, transparent 170px, rgba(0,0,0,.93) 310px)` }} />}
      <div className="gz-bolt" aria-hidden="true" />

      {open && (
        <div className="gz-modal" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="gz-file" role="dialog" aria-label={`Case ${open.caseNo}`}>
            <div className="gz-file-tab">CASE No. {open.caseNo}</div>
            <div className="gz-file-body">
              <h3>{open.title}</h3>
              <p className="gz-typed">{open.file.slice(0, typed)}<span className="gz-caret" /></p>
              <button className="gz-btn ghost" onClick={() => setOpen(null)}>Close the file</button>
            </div>
            <div className="gz-stamp">SOLVED</div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Big halftone numbers. Pages without a résumé figure show the project name instead. */
function Figures({ page, big = false }: { page: Page; big?: boolean }) {
  if (page.figures.length === 0) {
    return <div className={`halftone gz-figure ${big ? "big" : ""}`}><b>{page.project.name}</b></div>;
  }
  return (
    <div className="gz-figures">
      {page.figures.map((f) => (
        <div key={f.label} className={`halftone gz-figure ${big ? "big" : ""}`}>
          <b>{f.value}</b>
          <span>{f.label}</span>
        </div>
      ))}
    </div>
  );
}
