"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { apps } from "@/lib/apps";
import { projects, journey, linkedin, freelance, groups, groupOf } from "@/content/site";
import { useOS } from "./store";
import { AppIcon } from "./AppIcon";

type Hit = { label: string; kind: string; app: string; keywords: string; folder?: string };

export function buildIndex(): Hit[] {
  return [
    ...apps.filter((a) => !a.id.startsWith("project:")).map((a) => ({ label: a.title, kind: "App", app: a.id, keywords: a.description })),
    ...freelance.map((f) => ({ label: f.client, kind: `Freelance · ${f.kind}`, app: "studio", keywords: `${f.summary} ${f.stack.join(" ")} freelance client` })),
    ...groups.map((g) => ({ label: g.name, kind: g.kind === "work" ? "Folder · Work" : "Folder · Personal", app: "finder", folder: g.id, keywords: `${g.blurb} ${g.role ?? ""}` })),
    ...projects.map((p) => ({ label: p.name, kind: `${groupOf(p)?.name ?? "Project"} · ${p.kind}`, app: `project:${p.slug}`, keywords: `${p.summary} ${p.stack.join(" ")}` })),
    ...journey.map((j) => ({ label: j.title, kind: j.kind, app: "uncharted", keywords: j.text })),
    ...linkedin.skills.map((s) => ({ label: s, kind: "Skill", app: "browser", keywords: "skill" })),
  ];
}

export function search(index: Hit[], q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return index.slice(0, 8);
  return index.filter((h) => `${h.label} ${h.kind} ${h.keywords}`.toLowerCase().includes(s)).slice(0, 8);
}

export function Spotlight() {
  const os = useOS();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const index = useMemo(buildIndex, []);
  const hits = search(index, q);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === " ")) {
        e.preventDefault();
        os.setSpotlight(!os.spotlight);
      } else if (e.key === "Escape" && os.spotlight) os.setSpotlight(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [os]);

  useEffect(() => {
    if (os.spotlight) {
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 10);
    }
  }, [os.spotlight]);

  if (!os.spotlight) return null;
  const go = (h: Hit) => {
    os.setSpotlight(false);
    if (h.folder) os.openFolder(h.folder);
    else os.open(h.app);
  };

  return (
    <div className="spot-wrap" onPointerDown={(e) => e.target === e.currentTarget && os.setSpotlight(false)}>
      <div className="spot glass" role="dialog" aria-label="Search">
        <label className="spot-in">
          <svg width="22" height="22" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={input}
            value={q}
            placeholder="Search projects, skills, journey…"
            aria-label="Search"
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") setSel((v) => Math.min(v + 1, hits.length - 1));
              if (e.key === "ArrowUp") setSel((v) => Math.max(v - 1, 0));
              if (e.key === "Enter" && hits[sel]) go(hits[sel]);
            }}
          />
        </label>
        <div className="spot-list">
          {hits.length === 0 && <div className="spot-empty">No results for “{q}”</div>}
          {hits.map((h, i) => (
            <button key={h.kind + h.label} className={`spot-row ${i === sel ? "on" : ""}`} onClick={() => go(h)} onMouseEnter={() => setSel(i)}>
              <AppIcon id={h.app} size={26} />
              <span className="spot-l">{h.label}</span>
              <span className="spot-k">{h.kind}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
