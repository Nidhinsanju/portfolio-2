"use client";

import { apps, getApp } from "@/lib/apps";
import { Wallpaper } from "./Wallpaper";
import { site, groups, projectsIn } from "@/content/site";
import { useOS } from "./store";
import { AppIcon } from "./AppIcon";
import { AppContent } from "@/components/apps/registry";
import { Spotlight } from "./Spotlight";
import { useClock } from "./Desktop";

const DOCK = ["finder", "browser", "mail", "resume"];

/**
 * Mobile: the same apps, as a phone home screen. No fake status bar (the real
 * phone already has one) and no swipe gestures (Safari owns those): a visible
 * back button and home bar instead.
 */
export function Phone() {
  const os = useOS();
  const time = useClock({ hour: "2-digit", minute: "2-digit" });
  const date = useClock({ weekday: "long", day: "numeric", month: "long" });
  const front = os.front ? os.wins.find((w) => w.id === os.front && !w.minimized) : null;
  const meta = front ? getApp(front.id) : null;
  const grid = apps.filter((a) => !DOCK.includes(a.id) && !a.id.startsWith("project:"));

  const home = () => os.wins.forEach((w) => os.minimize(w.id));

  return (
    <div className="phone wall">
      <Wallpaper animated={false} />
      <main className="ph-home" aria-hidden={!!front}>
        <div className="ph-widget glass">
          <div className="ph-time" suppressHydrationWarning>{time}</div>
          <div className="ph-date" suppressHydrationWarning>{date}</div>
          <div className="ph-name">{site.name}</div>
          <div className="ph-role">{site.role}</div>
        </div>
        <button className="ph-search glass" onClick={() => os.setSpotlight(true)}>
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          Search
        </button>
        <div className="ph-grid">
          {grid.map((a) => (
            <button key={a.id} className="ph-app" onClick={() => os.open(a.id)}>
              <AppIcon id={a.id} size={60} />
              <span>{a.title}</span>
            </button>
          ))}
          {groups.map((g) => (
            <button key={g.id} className="ph-app" onClick={() => os.openFolder(g.id)}>
              <span className={`ph-folder ${g.kind}`}>
                {projectsIn(g.id).slice(0, 4).map((p) => <AppIcon key={p.slug} id={`project:${p.slug}`} size={20} />)}
              </span>
              <span>{g.name}</span>
            </button>
          ))}
        </div>
        <nav className="ph-dock glass" aria-label="Dock">
          {DOCK.map((id) => (
            <button key={id} className="ph-app" onClick={() => os.open(id)} aria-label={getApp(id)?.title}>
              <AppIcon id={id} size={60} />
            </button>
          ))}
        </nav>
      </main>

      {front && meta && (
        <section className="ph-sheet" key={front.id} aria-label={meta.title}>
          <header className="ph-bar">
            <button onClick={() => os.close(front.id)} aria-label="Back">‹ Back</button>
            <b>{meta.title}</b>
            <button onClick={home} aria-label="Home">Home</button>
          </header>
          <div className="ph-body">
            <AppContent id={front.id} />
          </div>
          <button className="ph-homebar" onClick={home} aria-label="Go to home screen"><span /></button>
        </section>
      )}
      <Spotlight />
    </div>
  );
}
