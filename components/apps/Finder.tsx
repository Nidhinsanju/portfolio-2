"use client";

import { useState } from "react";
import { projects } from "@/content/site";
import { useOS } from "@/components/os/store";

export default function Finder() {
  const os = useOS();
  const [sel, setSel] = useState(0);
  const p = projects[sel];
  return (
    <div className="finder">
      <aside className="finder-side">
        <div className="finder-h">Favourites</div>
        <button className="finder-link on">Projects</button>
      </aside>
      <div className="finder-grid">
        {projects.map((x, i) => (
          <button
            key={x.slug}
            className={`finder-item ${i === sel ? "on" : ""}`}
            onClick={() => setSel(i)}
            onDoubleClick={() => os.open(`project:${x.slug}`)}
          >
            <svg width="64" height="50" viewBox="0 0 76 60" aria-hidden="true">
              <path d="M2 10a6 6 0 0 1 6-6h20l6 7h34a6 6 0 0 1 6 6v35a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill={x.color} />
              <rect x="2" y="18" width="72" height="40" rx="6" fill={x.color} opacity=".72" />
            </svg>
            <span>{x.name}</span>
          </button>
        ))}
      </div>
      <aside className="finder-preview">
        <div className="finder-swatch" style={{ background: p.theme.bg, color: p.theme.accent }}>
          {p.name}
        </div>
        <h2>{p.name}</h2>
        <div className="finder-meta">{p.year} · {p.kind}</div>
        <p>{p.summary}</p>
        <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
        <button className="btn-primary" onClick={() => os.open(`project:${p.slug}`)}>Open app →</button>
      </aside>
    </div>
  );
}
