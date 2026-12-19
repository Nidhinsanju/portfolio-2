"use client";

import { Fragment } from "react";
import { resumeDoc as r, site, type ResumeEntry } from "@/content/site";

/**
 * The résumé, laid out like the downloadable PDF (one A4 page, LaTeX style),
 * with the same text. The content lives in content/site.ts → resumeDoc.
 */
export default function Resume() {
  return (
    <div className="resume">
      <div className="resume-bar">
        <span>Résumé.pdf — 1 page</span>
        <a className="btn-primary" href={site.resumePdf} download="Nidhin_Sanju_K_Resume.pdf">Download PDF</a>
      </div>

      <div className="rs-desk">
        <article className="rs-page" aria-label={`Résumé of ${r.name}`}>
          <header className="rs-head">
            <h1>{r.name}</h1>
            <p className="rs-contact">
              {r.contact.map((c, i) => (
                <Fragment key={c.label}>
                  {i > 0 && <span className="rs-sep"> | </span>}
                  {c.url ? <a href={c.url} target={c.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{c.label}</a> : c.label}
                </Fragment>
              ))}
            </p>
          </header>

          <Section title="Summary">
            <p className="rs-para"><Rich text={r.summary} /></p>
          </Section>

          <Section title="Experience">
            {r.experience.map((e) => <Entry key={e.title + e.org} e={e} />)}
          </Section>

          <Section title="Skills">
            <dl className="rs-skills">
              {r.skills.map(([k, v]) => (
                <Fragment key={k}>
                  <dt>{k}:</dt>
                  <dd>{v}</dd>
                </Fragment>
              ))}
            </dl>
          </Section>

          <Section title="Projects">
            {r.projects.map((e) => <Entry key={e.title} e={e} />)}
          </Section>

          <Section title="Education">
            {r.education.map((e) => <Entry key={e.title} e={e} />)}
          </Section>
        </article>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rs-sec">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** A role, project or degree: bold title | organisation, date or links on the right, then bullets. */
function Entry({ e }: { e: ResumeEntry }) {
  return (
    <div className="rs-entry">
      <div className="rs-line">
        <span><b>{e.title}</b>{e.org && <> | {e.org}</>}</span>
        {e.right && <span className="rs-right">{e.right}</span>}
        {e.links && (
          <span className="rs-right">
            {e.links.map((l, i) => (
              <Fragment key={l.label}>
                {i > 0 && " | "}
                <a href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
              </Fragment>
            ))}
          </span>
        )}
      </div>
      {e.bullets && (
        <ul>
          {e.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}
        </ul>
      )}
    </div>
  );
}

/** Render `**bold**` segments as bold, the rest as plain text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
