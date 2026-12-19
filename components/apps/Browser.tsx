"use client";

import { useEffect, useState } from "react";
import { accounts, linkedin, site } from "@/content/site";

type TabId = "github" | "linkedin" | "ai";
const host = site.url.replace(/^https?:\/\//, "");

const TABS: { id: TabId; label: string; path: string; real: string; dot: string }[] = [
  { id: "github", label: "GitHub", path: "github", real: accounts.githubUrl, dot: "#24292f" },
  { id: "linkedin", label: "LinkedIn", path: "linkedin", real: accounts.linkedin, dot: "#0a66c2" },
  { id: "ai", label: "AI reading list", path: "reading/ai", real: "https://news.ycombinator.com", dot: "#7c3aed" },
];

/** Fetch JSON; with `everyMs`, fetch again on that interval while the tab stays open. */
function useJSON<T>(url: string, everyMs?: number) {
  const [data, setData] = useState<T | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    let live = true;
    const load = () =>
      fetch(url, { cache: "no-store" }).then((r) => r.json()).then((j) => live && setData(j)).catch(() => live && setErr(true));
    load();
    const id = everyMs ? setInterval(load, everyMs) : undefined;
    return () => {
      live = false;
      if (id) clearInterval(id);
    };
  }, [url, everyMs]);
  return { data, err };
}

const Skeleton = () => <div className="bz-skel"><span /><span /><span /></div>;

function GitHubTab() {
  const { data } = useJSON<any>("/api/github");
  if (!data) return <Skeleton />;
  if (!data.ok) return <div className="bz-empty">Couldn’t reach GitHub right now. <a href={accounts.githubUrl} target="_blank" rel="noreferrer">Open the profile ↗</a></div>;
  const max = Math.max(1, ...(data.calendar?.weeks.flat() ?? [1]));
  return (
    <div className="gh">
      <aside className="gh-side">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={data.user.avatar} alt="" width={180} height={180} />
        <h2>{data.user.name ?? data.user.login}</h2>
        <div className="gh-login">{data.user.login}</div>
        {data.user.bio && <p>{data.user.bio}</p>}
        <div className="gh-stats"><b>{data.user.followers}</b> followers · <b>{data.user.following}</b> following</div>
        <div className="gh-stats"><b>{data.user.publicRepos}</b> public repositories</div>
      </aside>
      <div className="gh-main">
        <h3>Popular repositories</h3>
        <div className="gh-repos">
          {data.top.map((r: any) => (
            <a key={r.name} className="gh-repo" href={r.url} target="_blank" rel="noreferrer">
              <b>{r.name}</b>
              <p>{r.description ?? "No description"}</p>
              <span>{r.language ?? "—"} · ★ {r.stars} · forks {r.forks}</span>
            </a>
          ))}
        </div>
        {data.calendar ? (
          <>
            <h3>{data.calendar.total} contributions in the last year</h3>
            <div className="gh-cal">
              {data.calendar.weeks.map((w: number[], i: number) => (
                <div key={i}>{w.map((d, k) => <span key={k} style={{ opacity: d ? 0.25 + 0.75 * (d / max) : 1, background: d ? "#2da44e" : "#ebedf0" }} />)}</div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h3>Top languages</h3>
            <div className="gh-langs">{data.languages.map(([l, n]: [string, number]) => <span key={l}>{l} <b>{n}</b></span>)}</div>
          </>
        )}
      </div>
    </div>
  );
}

function LinkedInTab() {
  return (
    <div className="li">
      <div className="li-card">
        <div className="li-cover" />
        <div className="li-avatar">{site.shortName}</div>
        <h2>{site.name}</h2>
        <p className="li-head">{linkedin.headline}</p>
        <p className="li-loc">{site.location} · <a href={accounts.linkedin} target="_blank" rel="noreferrer">Contact info</a></p>
        <div className="li-actions"><a className="li-btn" href={accounts.linkedin} target="_blank" rel="noreferrer">Connect</a><a className="li-btn ghost" href={`mailto:${site.email}`}>Message</a></div>
      </div>
      <section className="li-card pad"><h3>About</h3><p>{linkedin.about}</p></section>
      <section className="li-card pad">
        <h3>Experience</h3>
        {linkedin.experience.map((e) => (
          <div className="li-exp" key={e.role + e.company}><span className="li-logo">{e.company.replace(/[^A-Za-z]/g, "").slice(0, 1) || "•"}</span><div><b>{e.role}</b><div>{e.company}</div><div className="li-dim">{e.period}</div><p>{e.text}</p></div></div>
        ))}
      </section>
      <section className="li-card pad">
        <h3>Education</h3>
        {linkedin.education.map((e) => <div className="li-exp" key={e.school}><span className="li-logo">{e.school.replace(/[^A-Za-z]/g, "").slice(0, 1) || "•"}</span><div><b>{e.school}</b><div>{e.degree}</div><div className="li-dim">{e.period}</div></div></div>)}
      </section>
      <section className="li-card pad"><h3>Skills</h3><div className="chips">{linkedin.skills.map((s) => <span key={s}>{s}</span>)}</div></section>
    </div>
  );
}

/** "3 hours ago", "yesterday"… for the freshness line. */
function ago(iso: string) {
  const mins = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (mins < 60) return `${mins} min ago`;
  const h = Math.round(mins / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

function FeedTab({ title, sub }: { title: string; sub: string }) {
  // Re-check every 10 minutes while open, so a tab left open picks up new stories.
  const { data } = useJSON<any>("/api/feed", 10 * 60 * 1000);
  return (
    <div className="feed">
      <header>
        <h2>{title}</h2>
        <p>{sub}</p>
        {data?.latest && (
          <div className="feed-fresh"><i aria-hidden="true" />Live · newest story {ago(data.latest)} · checks for new stories every {data.refreshMinutes} minutes</div>
        )}
      </header>
      {!data ? <Skeleton /> : data.items.length === 0 ? <div className="bz-empty">No posts to show yet.</div> : (
        <ol>
          {data.items.map((i: any) => (
            <li key={i.link}><a href={i.link} target="_blank" rel="noreferrer">{i.title}</a><span>{i.source}{i.date ? ` · ${new Date(i.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : ""}</span></li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default function Browser() {
  const [tab, setTab] = useState<TabId>("github");
  const [open, setOpen] = useState<TabId[]>(TABS.map((t) => t.id));
  const t = TABS.find((x) => x.id === tab)!;
  return (
    <div className="bz">
      <div className="bz-tabs" role="tablist">
        {TABS.filter((x) => open.includes(x.id)).map((x) => (
          <div key={x.id} className={`bz-tab ${x.id === tab ? "on" : ""}`}>
            <button role="tab" aria-selected={x.id === tab} onClick={() => setTab(x.id)}>
              <span className="bz-fav" style={{ background: x.dot }} /><span className="bz-tab-l">{x.label}</span>
            </button>
            <button className="bz-x" aria-label={`Close ${x.label} tab`} onClick={() => {
              const rest = open.filter((o) => o !== x.id);
              setOpen(rest.length ? rest : TABS.map((q) => q.id));
              if (x.id === tab) setTab((rest[0] ?? "github") as TabId);
            }}>
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1L1 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            </button>
          </div>
        ))}
      </div>
      <div className="bz-bar">
        <svg className="bz-lock" width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><rect x="1" y="5.5" width="9" height="7" rx="1.5" fill="currentColor" /><path d="M3 5.5V4a2.5 2.5 0 0 1 5 0v1.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        <span className="bz-url"><b>{host}</b>/{t.path}</span>
        <a className="bz-real" href={t.real} target="_blank" rel="noreferrer">Open real profile ↗</a>
      </div>
      <div className="bz-page" key={tab}>
        {tab === "github" && <GitHubTab />}
        {tab === "linkedin" && <LinkedInTab />}
        {tab === "ai" && <FeedTab title="What I’m reading in AI" sub="Headlines I follow, updated through the day. Each one links to the original." />}
      </div>
    </div>
  );
}
