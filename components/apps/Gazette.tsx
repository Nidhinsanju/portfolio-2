"use client";

import { useEffect, useRef, useState } from "react";
import { accounts, gazette, site } from "@/content/site";

type Case = { caseNo: string; title: string; file: string };

export default function Gazette() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"front" | "cases" | "wanted">("front");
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

  const cases: Case[] = [
    { caseNo: gazette.lead.caseNo, title: gazette.lead.headline, file: gazette.lead.file },
    ...gazette.stories.map((s) => ({ caseNo: s.caseNo, title: s.headline, file: s.file })),
  ];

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
          {(["front", "cases", "wanted"] as const).map((t) => (
            <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t === "front" ? "Front page" : t === "cases" ? "Case files" : "Wanted"}</button>
          ))}
          <button className={`gz-lights ${dark ? "on" : ""}`} onClick={() => setDark(!dark)}>{dark ? "Lights on" : "Flashlight"}</button>
        </nav>

        {tab === "front" && (
          <div className="gz-front">
            <div className="gz-lead">
              <div className="gz-kicker">{gazette.lead.kicker}</div>
              <h2 className="gz-h1">{gazette.lead.headline}</h2>
              <p className="gz-deck">{gazette.lead.deck}</p>
              <div className="gz-lead-row">
                <div className="halftone gz-photo"><span>Photo: drop an image in /public and use it here</span></div>
                <div className="gz-lead-copy">
                  <div className="gz-caption">The city never sleeps. Neither did the deploy pipeline.</div>
                  <p>{gazette.lead.body}</p>
                  <button className="gz-btn" onClick={() => setOpen(cases[0])}>Open the case file →</button>
                </div>
              </div>
            </div>
            <div className="gz-col">
              <div className="gz-label">Also on the beat</div>
              {gazette.stories.map((s, i) => (
                <button key={s.headline} className="gz-story" onClick={() => setOpen(cases[i + 1])}>
                  <h3>{s.headline}</h3>
                  <p>{s.text}</p>
                </button>
              ))}
              <div className="gz-weather">Weather: heavy rain, scattered refactors. Visibility: whatever your flashlight finds.</div>
            </div>
            <div className="gz-col">
              <div className="gz-label">Detective’s notebook</div>
              <div className="gz-notebook"><div>Known skills:</div>{gazette.notebook.map((n) => <div key={n}>— {n}</div>)}</div>
              <button className="gz-wanted-mini" onClick={() => setTab("wanted")}>
                <b>Wanted</b>
                <span>Your next case. Inquire within →</span>
              </button>
            </div>
          </div>
        )}

        {tab === "cases" && (
          <div className="gz-board">
            {cases.map((c, i) => (
              <button key={c.caseNo} className="gz-polaroid" style={{ transform: `rotate(${[-3, 2, -1][i % 3]}deg)` }} onClick={() => setOpen(c)}>
                <div className="halftone gz-pol-img" />
                <div className="gz-type">CASE #{c.caseNo}</div>
                <b>{c.title}</b>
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
