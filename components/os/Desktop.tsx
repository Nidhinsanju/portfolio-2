"use client";

import { useEffect, useState } from "react";
import { apps, getApp } from "@/lib/apps";
import { site, projects } from "@/content/site";
import { useOS } from "./store";
import { Window } from "./Window";
import { AppIcon } from "./AppIcon";
import { Spotlight } from "./Spotlight";

export function useClock(opts: Intl.DateTimeFormatOptions) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleString("en-GB", opts));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return now;
}

function MenuBar() {
  const os = useOS();
  const clock = useClock({ weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const front = os.front ? getApp(os.front)?.title : "Finder";
  return (
    <nav className="menubar glass" aria-label="Menu bar">
      <button className="mb-logo" aria-label={`About ${site.name}`} onClick={() => os.open("notes")}>
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 1a7 7 0 0 1 0 14z" fill="currentColor" />
        </svg>
      </button>
      <b className="mb-app">{front}</b>
      <button className="mb-item" onClick={() => os.open("finder")}>Projects</button>
      <button className="mb-item" onClick={() => os.open("browser")}>Profiles</button>
      <button className="mb-item" onClick={() => os.open("gazette")}>Stories</button>
      <button className="mb-item" onClick={() => os.open("uncharted")}>Journey</button>
      <button className="mb-item" onClick={() => os.open("mail")}>Contact</button>
      <span className="mb-right">
        <button className="mb-quick" onClick={() => os.open("resume")}>Quick view</button>
        <button className="mb-icon" aria-label="Search (Ctrl+K)" onClick={() => os.setSpotlight(true)}>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <span suppressHydrationWarning>{clock}</span>
      </span>
    </nav>
  );
}

function Dock() {
  const os = useOS();
  const dockApps = apps.filter((a) => a.inDock);
  const running = new Set(os.wins.map((w) => w.id));
  return (
    <nav className="dock glass" aria-label="Dock">
      {dockApps.map((a) => (
        <button key={a.id} className="dk" onClick={() => os.open(a.id)} aria-label={a.title} title={a.title}>
          <AppIcon id={a.id} />
          <span className="dk-dot" style={{ opacity: running.has(a.id) ? 1 : 0 }} />
        </button>
      ))}
      <span className="dk-sep" />
      {projects.map((p) => (
        <button key={p.slug} className="dk" onClick={() => os.open(`project:${p.slug}`)} aria-label={p.name} title={p.name}>
          <AppIcon id={`project:${p.slug}`} />
          <span className="dk-dot" style={{ opacity: running.has(`project:${p.slug}`) ? 1 : 0 }} />
        </button>
      ))}
    </nav>
  );
}

export function Desktop() {
  const os = useOS();
  return (
    <div className="desktop wall">
      <MenuBar />

      <div className="desk-icons">
        <button className="desk-icon" onClick={() => os.open("resume")}>
          <AppIcon id="resume" size={52} />
          <span>Résumé.pdf</span>
        </button>
        {projects.map((p) => (
          <button key={p.slug} className="desk-icon" onClick={() => os.open(`project:${p.slug}`)}>
            <AppIcon id={`project:${p.slug}`} size={52} />
            <span>{p.name}</span>
          </button>
        ))}
      </div>

      <aside className="widget glass">
        <div className="widget-k">Currently</div>
        <div className="widget-t">{site.role}</div>
        <div className="widget-p">{site.available}. Press <kbd>Ctrl</kbd> <kbd>K</kbd> to search anything.</div>
      </aside>

      {os.wins.map((w) => (
        <Window key={w.id} win={w} />
      ))}

      <Spotlight />
      <Dock />
    </div>
  );
}
