"use client";

import { useState } from "react";
import { notes } from "@/content/site";

export default function Notes() {
  const [i, setI] = useState(0);
  return (
    <div className="notes">
      <aside className="notes-list">
        {notes.map((n, k) => (
          <button key={n.title} className={k === i ? "on" : ""} onClick={() => setI(k)}>
            <b>{n.title}</b>
            <span>{n.body.split("\n")[0]}</span>
          </button>
        ))}
      </aside>
      <article className="notes-body">
        <h1>{notes[i].title}</h1>
        {notes[i].body.split("\n").map((l, k) => <p key={k}>{l}</p>)}
      </article>
    </div>
  );
}
