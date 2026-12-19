"use client";

import { accounts, linkedin, projects, site } from "@/content/site";

/** The plain, fast "recruiter view": everything important on one page. */
export default function Resume() {
  return (
    <div className="resume">
      <div className="resume-bar">
        <span>Résumé.pdf — 1 page</span>
        <a className="btn-primary" href={site.resumePdf} download>Download PDF</a>
      </div>
      <article className="resume-page">
        <header>
          <h1>{site.name}</h1>
          <div className="resume-role">{site.role} · {site.location}</div>
          <div className="resume-links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={accounts.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={accounts.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a href={accounts.leetcodeUrl} target="_blank" rel="noreferrer">LeetCode</a>
          </div>
        </header>
        <p className="resume-sum">{linkedin.about}</p>
        <h2>Experience</h2>
        {linkedin.experience.map((e) => (
          <div className="resume-item" key={e.role + e.company}>
            <div><b>{e.role}</b>, {e.company}</div><span>{e.period}</span>
            <p>{e.text}</p>
          </div>
        ))}
        <h2>Projects</h2>
        {projects.map((p) => (
          <div className="resume-item" key={p.slug}>
            <div><b>{p.name}</b> — {p.summary}</div><span>{p.year}</span>
            <p>{p.stack.join(" · ")}</p>
          </div>
        ))}
        <h2>Education</h2>
        {linkedin.education.map((e) => (
          <div className="resume-item" key={e.school}>
            <div><b>{e.degree}</b>, {e.school}</div><span>{e.period}</span>
          </div>
        ))}
        <h2>Skills</h2>
        <p>{linkedin.skills.join(" · ")}</p>
      </article>
    </div>
  );
}
