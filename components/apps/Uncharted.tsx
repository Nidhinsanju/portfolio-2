"use client";

import { useState } from "react";
import { journey, site } from "@/content/site";
import { useOS } from "@/components/os/store";

const W = 11;
const H = 8;
const WATER = new Set(["3,0", "3,1", "3,2", "6,5", "6,6", "6,7", "7,5", "8,1", "9,1"]);
// Where each journey stop sits on the map (same order as content/site.ts → journey).
const SPOTS = ["1,6", "2,3", "4,5", "5,1", "8,3", "10,0", "9,6", "0,0"];
const GLYPHS = ["●", "◆", "■", "◆", "■", "▲", "■", "■"];
const START = { x: 1, y: 6 };

const key = (x: number, y: number) => `${x},${y}`;
const reveal = (p: { x: number; y: number }, seen: Set<string>) => {
  const s = new Set(seen);
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) s.add(key(p.x + dx, p.y + dy));
  return s;
};

const marks = Object.fromEntries(journey.map((j, i) => [SPOTS[i], { ...j, glyph: GLYPHS[i] }]));

function fresh() {
  return {
    p: START,
    seen: reveal(START, new Set()),
    found: new Set([journey[0].id]),
    cur: journey[0].id,
    steps: 0,
    log: [{ day: "Day 0", text: `Made camp: ${journey[0].title}` }],
  };
}

export default function Uncharted() {
  const os = useOS();
  const [s, setS] = useState(fresh);

  const moveTo = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    if (Math.abs(x - s.p.x) + Math.abs(y - s.p.y) !== 1 || WATER.has(key(x, y))) return;
    const p = { x, y };
    const steps = s.steps + 1;
    const m = marks[key(x, y)];
    const next = { ...s, p, seen: reveal(p, s.seen), steps };
    if (m) {
      next.cur = m.id;
      if (!s.found.has(m.id)) {
        next.found = new Set(s.found).add(m.id);
        next.log = [...s.log, { day: `Day ${steps}`, text: `Found ${m.title}` }].slice(-4);
      }
    }
    setS(next);
  };

  const cur = journey.find((j) => j.id === s.cur) ?? journey[0];
  const pct = Math.round((s.seen.size > W * H ? W * H : [...s.seen].filter((k) => { const [x, y] = k.split(",").map(Number); return x >= 0 && y >= 0 && x < W && y < H; }).length) / (W * H) * 100);
  const isSummit = cur.id === journey[journey.length - 1].id;

  return (
    <div className="un">
      <header className="un-head">
        <div>
          <div className="un-k">Uncharted · the journey of</div>
          <h1>{site.name}</h1>
        </div>
        <p>Click a dashed tile next to you to move. Every landmark is a stop on my career path.</p>
      </header>
      <div className="un-body">
        <div className="un-mapwrap">
          <div className="un-map" style={{ gridTemplateColumns: `repeat(${W}, 1fr)` }}>
            {Array.from({ length: W * H }, (_, i) => {
              const x = i % W, y = Math.floor(i / W), k = key(x, y);
              const seen = s.seen.has(k), m = marks[k], here = s.p.x === x && s.p.y === y;
              const adj = Math.abs(x - s.p.x) + Math.abs(y - s.p.y) === 1 && !WATER.has(k);
              let cls = "fog", glyph = "";
              if (seen) {
                if (WATER.has(k)) cls = "water";
                else if (m) { cls = s.found.has(m.id) ? "mark found" : "mark"; glyph = here ? "" : m.glyph; }
                else { cls = "ground"; glyph = here ? "" : "·"; }
              }
              return (
                <button
                  key={k}
                  className={`un-tile ${cls} ${adj ? "adj" : ""}`}
                  onClick={() => moveTo(x, y)}
                  aria-label={`${seen ? (m ? m.title : WATER.has(k) ? "water" : "open ground") : "unexplored"}, column ${x + 1}, row ${y + 1}`}
                >
                  {glyph}
                  {here && <><span className="un-ping" /><span className="un-me" /></>}
                </button>
              );
            })}
          </div>
          <div className="un-legend"><span><i className="fog" />Unexplored</span><span><i className="water" />Water</span><span><i className="mark" />Landmark</span><span><i className="mark found" />Discovered</span></div>
        </div>
        <aside className="un-side">
          <div className="un-stats">
            <div><span>Explored</span><b>{pct}%</b></div>
            <div><span>Discoveries</span><b>{s.found.size}<i>/{journey.length}</i></b></div>
          </div>
          <div className="un-card">
            <span>{cur.kind}</span>
            <h2>{cur.title}</h2>
            <p>{cur.text}</p>
            {isSummit && <button className="un-cta" onClick={() => os.open("mail")}>Send a message →</button>}
          </div>
          <div className="un-log">
            <div className="un-k">Journal</div>
            {s.log.map((l, i) => <div key={i}><span>{l.day}</span>{l.text}</div>)}
          </div>
          <div className="un-ctrl">
            <div className="un-pad">
              <span /><button onClick={() => moveTo(s.p.x, s.p.y - 1)} aria-label="Move up">↑</button><span />
              <button onClick={() => moveTo(s.p.x - 1, s.p.y)} aria-label="Move left">←</button>
              <button onClick={() => moveTo(s.p.x, s.p.y + 1)} aria-label="Move down">↓</button>
              <button onClick={() => moveTo(s.p.x + 1, s.p.y)} aria-label="Move right">→</button>
            </div>
            <div className="un-btns">
              <button className="un-reveal" onClick={() => {
                const seen = new Set<string>();
                for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) seen.add(key(x, y));
                setS({ ...s, seen, found: new Set(journey.map((j) => j.id)), cur: journey[journey.length - 1].id, log: [...s.log, { day: `Day ${s.steps}`, text: "Map revealed." }].slice(-4) });
              }}>In a hurry? Reveal the map</button>
              <button className="un-reset" onClick={() => setS(fresh())}>Start over</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
