"use client";

import { useState } from "react";
import { groups, projectsIn, type Group, type Project } from "@/content/site";
import { useOS } from "@/components/os/store";
import { AppIcon, FolderIcon } from "@/components/os/AppIcon";

/**
 * Projects window. Top level: one folder per company, plus the Personal Lab.
 * Inside a folder: the projects done there. Double-click (or Enter) opens.
 */
export default function Finder() {
  const os = useOS();
  const folder = groups.find((g) => g.id === os.folder) ?? null;
  const [sel, setSel] = useState<string | null>(null);
  // Touch screens have no double-click: a tap opens, like on a phone.
  const touch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  const go = (id: string | null) => {
    os.setFolder(id);
    setSel(null);
  };

  const work = groups.filter((g) => g.kind === "work");
  const personal = groups.filter((g) => g.kind === "personal");
  const items = folder ? projectsIn(folder.id) : [];
  const selGroup = !folder ? groups.find((g) => g.id === sel) ?? groups[0] : null;
  const selProject = folder ? items.find((p) => p.slug === sel) ?? items[0] : null;

  return (
    <div className="finder">
      <aside className="finder-side" aria-label="Sidebar">
        <div className="finder-h">Favourites</div>
        <SideLink on={!folder} onClick={() => go(null)}>All projects</SideLink>
        <div className="finder-h">Work</div>
        {work.map((g) => (
          <SideLink key={g.id} on={folder?.id === g.id} onClick={() => go(g.id)}>{g.name}</SideLink>
        ))}
        <div className="finder-h">Personal</div>
        {personal.map((g) => (
          <SideLink key={g.id} on={folder?.id === g.id} onClick={() => go(g.id)}>{g.name}</SideLink>
        ))}
        <div className="finder-h">Locations</div>
        <SideLink on={false} onClick={() => os.open("studio")}>Freelance</SideLink>
      </aside>

      <div className="finder-main">
        <div className="finder-bar">
          <button className="finder-back" onClick={() => go(null)} disabled={!folder} aria-label="Back to all projects">‹</button>
          <nav className="finder-crumbs" aria-label="Path">
            <button onClick={() => go(null)}>Projects</button>
            {folder && (<><span aria-hidden="true">›</span><b>{folder.name}</b></>)}
          </nav>
        </div>

        {!folder ? (
          <div className="finder-scroll">
            <Section title="Work experience" note="One folder per company">
              {work.map((g) => (
                <FolderTile key={g.id} g={g} on={selGroup?.id === g.id} onSelect={() => (touch ? go(g.id) : setSel(g.id))} onOpen={() => go(g.id)} />
              ))}
            </Section>
            <Section title="Personal" note="Side projects and experiments">
              {personal.map((g) => (
                <FolderTile key={g.id} g={g} on={selGroup?.id === g.id} onSelect={() => (touch ? go(g.id) : setSel(g.id))} onOpen={() => go(g.id)} />
              ))}
            </Section>
          </div>
        ) : (
          <div className="finder-scroll">
            <div className={`finder-folderhead ${folder.kind}`}>
              <FolderIcon kind={folder.kind} size={40} />
              <div>
                <b>{folder.name}</b>
                <span>{folder.kind === "work" ? `${folder.role} · ${folder.period}` : "Personal · side projects"}</span>
              </div>
            </div>
            <div className="finder-grid">
              {items.map((p) => (
                <button
                  key={p.slug}
                  className={`finder-item ${selProject?.slug === p.slug ? "on" : ""}`}
                  onClick={() => (touch ? os.open(`project:${p.slug}`) : setSel(p.slug))}
                  onDoubleClick={() => os.open(`project:${p.slug}`)}
                  onKeyDown={(e) => e.key === "Enter" && os.open(`project:${p.slug}`)}
                >
                  <AppIcon id={`project:${p.slug}`} size={56} />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <aside className="finder-preview">
        {selGroup && <GroupPreview g={selGroup} onOpen={() => go(selGroup.id)} />}
        {selProject && folder && <ProjectPreview p={selProject} g={folder} onOpen={() => os.open(`project:${selProject.slug}`)} />}
      </aside>
    </div>
  );
}

function SideLink({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button className={`finder-link ${on ? "on" : ""}`} onClick={onClick} aria-current={on ? "page" : undefined}>
      {children}
    </button>
  );
}

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="finder-sec">
      <div className="finder-sec-h"><b>{title}</b><span>{note}</span></div>
      <div className="finder-grid">{children}</div>
    </section>
  );
}

function FolderTile({ g, on, onSelect, onOpen }: { g: Group; on: boolean; onSelect: () => void; onOpen: () => void }) {
  const n = projectsIn(g.id).length;
  return (
    <button
      className={`finder-item ${on ? "on" : ""}`}
      onClick={onSelect}
      onDoubleClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
    >
      <FolderIcon kind={g.kind} size={64} />
      <span>{g.name}</span>
      <small>{n} {n === 1 ? "project" : "projects"}</small>
    </button>
  );
}

function GroupPreview({ g, onOpen }: { g: Group; onOpen: () => void }) {
  const list = projectsIn(g.id);
  return (
    <>
      <div className={`finder-badge ${g.kind}`}>{g.kind === "work" ? "Work" : "Personal Lab"}</div>
      <h2>{g.name}</h2>
      {g.kind === "work" && <div className="finder-meta">{g.role}<br />{g.period}</div>}
      <p>{g.blurb}</p>
      <ul className="finder-list">{list.map((p) => <li key={p.slug}>{p.name}</li>)}</ul>
      <button className="btn-primary" onClick={onOpen}>Open folder →</button>
    </>
  );
}

function ProjectPreview({ p, g, onOpen }: { p: Project; g: Group; onOpen: () => void }) {
  return (
    <>
      <div className="finder-swatch" style={{ background: p.theme.bg, color: p.theme.accent }}>{p.name}</div>
      <div className={`finder-badge ${g.kind}`}>{g.kind === "work" ? g.name : "Personal Lab"}</div>
      <h2>{p.name}</h2>
      <div className="finder-meta">{p.kind}</div>
      <p>{p.summary}</p>
      {p.stack.length > 0 && <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>}
      <button className="btn-primary" onClick={onOpen}>Open app →</button>
    </>
  );
}
