"use client";

import Image from "next/image";
import { freelance, site } from "@/content/site";
import { useOS } from "@/components/os/store";

/** Studio: the "Freelance" drive. A gallery of client work, styled apart from the OS. */
export default function Studio() {
  const os = useOS();
  const count = String(freelance.length).padStart(2, "0");

  return (
    <div className="st">
      <header className="st-head">
        <div className="st-path">/Volumes/Freelance</div>
        <div className="st-mast">
          <h1>Studio</h1>
          <p>
            Client work, built independently. Real clients, live sites: open any of them and click around.
          </p>
        </div>
        <div className="st-meta">
          <span>{count} clients</span>
          <span>Freelance</span>
          <span>{site.location}</span>
        </div>
      </header>

      <ol className="st-list">
        {freelance.map((f, i) => (
          <li key={f.slug} className="st-plate" style={{ "--st-bg": f.tone.bg, "--st-ink": f.tone.ink } as React.CSSProperties}>
            <a className="st-shot" href={f.url} target="_blank" rel="noreferrer" aria-label={`Open ${f.client} (live site)`}>
              <span className="st-frame">
                <span className="st-bar" aria-hidden="true">
                  <i /><i /><i />
                  <b>{f.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</b>
                </span>
                <Image src={f.image} alt={`Home page of ${f.client}`} width={960} height={600} sizes="(max-width: 700px) 100vw, 520px" />
              </span>
            </a>
            <div className="st-info">
              <div className="st-no">
                No. {String(i + 1).padStart(2, "0")}
                <span className="st-tag">Freelance</span>
              </div>
              <h2>{f.client}</h2>
              <div className="st-kind">{f.kind}{f.year && ` · ${f.year}`}</div>
              <p>{f.summary}</p>
              <p className="st-built"><b>What I built.</b> {f.built}</p>
              <div className="st-chips">{f.stack.map((s) => <span key={s}>{s}</span>)}</div>
              <a className="st-visit" href={f.url} target="_blank" rel="noreferrer">Visit live site ↗</a>
            </div>
          </li>
        ))}
      </ol>

      <footer className="st-foot">
        <span>Have a project in mind?</span>
        <button onClick={() => os.open("mail")}>Start a conversation →</button>
      </footer>
    </div>
  );
}
