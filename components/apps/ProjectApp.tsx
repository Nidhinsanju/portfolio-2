"use client";

import { projects, groupOf } from "@/content/site";
import { useOS } from "@/components/os/store";

/**
 * One component, many looks: each project's `theme` in content/site.ts picks
 * colours, font and a layout style (brutal · soft · terminal · editorial).
 */
export default function ProjectApp({ slug }: { slug: string }) {
  const os = useOS();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <div className="app-loading">Project not found</div>;
  const t = p.theme;
  const vars = { "--pa-bg": t.bg, "--pa-ink": t.ink, "--pa-accent": t.accent } as React.CSSProperties;
  const term = t.style === "terminal";
  const g = groupOf(p);

  return (
    <article className={`pa pa-${t.style} pa-f-${t.font}`} style={vars}>
      {g && (
        <div className={`pa-ribbon ${g.kind}`}>
          {g.kind === "work" ? `Work · ${g.name} · ${g.period}` : "Personal Lab · side project"}
        </div>
      )}
      <header className="pa-hero">
        <div className="pa-meta">{term ? `$ cat ${p.slug}/README.md` : p.kind}</div>
        <h1>{p.name}</h1>
        <p className="pa-sum">{p.summary}</p>
        <div className="pa-links">
          {p.links.live && <a href={p.links.live} target="_blank" rel="noreferrer" className="pa-btn">{term ? "./run --live" : "Visit live site ↗"}</a>}
          {p.links.code && <a href={p.links.code} target="_blank" rel="noreferrer" className="pa-btn ghost">{term ? "git clone" : "View code ↗"}</a>}
        </div>
      </header>
      <section className="pa-grid">
        {[
          ["The problem", p.problem],
          ["What I did", p.approach],
          ["The outcome", p.outcome],
        ].map(([h, body], i) => (
          <div key={h} className="pa-block">
            <span className="pa-n">{term ? `0${i + 1}>` : `0${i + 1}`}</span>
            <h2>{h}</h2>
            <p>{body}</p>
          </div>
        ))}
      </section>
      {p.stack.length > 0 && <section className="pa-stack">
        <h2>{term ? "dependencies" : "Built with"}</h2>
        <div className="pa-chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
      </section>}
      <footer className="pa-foot">
        <button onClick={() => os.open("mail")}>Ask me about this project</button>
      </footer>
    </article>
  );
}
