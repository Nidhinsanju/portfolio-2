"use client";

import { useEffect, useRef, useState } from "react";
import { accounts, linkedin, projects, site } from "@/content/site";
import { useOS } from "@/components/os/store";

type Line = { t: string; c?: string };

const HELP = "help · whoami · ls · open <project> · skills · socials · contact · resume · clear";

export default function Terminal() {
  const os = useOS();
  const [hist, setHist] = useState<Line[]>([
    { t: `Last login: ${new Date().toDateString()} on ttys001`, c: "dim" },
    { t: "Type help to see what this terminal can do.", c: "warn" },
  ]);
  const [cmd, setCmd] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [ptr, setPtr] = useState(-1);
  const end = useRef<HTMLDivElement>(null);

  // Braces matter: newer browsers return a Promise from scrollIntoView, and an
  // effect that returns anything but a function crashes React.
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [hist]);

  const run = (raw: string) => {
    const c = raw.trim();
    const out: Line[] = [{ t: `visitor ~ % ${c}` }];
    const later = (fn: () => void) => setTimeout(fn, 250);
    if (c === "clear") {
      setHist([]);
      return;
    }
    if (c === "help") out.push({ t: HELP, c: "info" });
    else if (c === "whoami") out.push({ t: `${site.name} — ${site.role}`, c: "warn" }, { t: site.tagline });
    else if (c === "ls") out.push({ t: projects.map((p) => p.slug).join("   ") });
    else if (c === "skills") out.push({ t: linkedin.skills.join(" · ") });
    else if (c === "socials") {
      out.push({ t: `github    ${accounts.githubUrl}` }, { t: `linkedin  ${accounts.linkedin}` }, { t: `leetcode  ${accounts.leetcodeUrl}` });
    } else if (c === "contact" || c === "sudo hire me") {
      out.push({ t: c === "sudo hire me" ? "[sudo] permission granted. Opening Mail…" : "Opening Mail…", c: "ok" });
      later(() => os.open("mail"));
    } else if (c === "resume") {
      out.push({ t: "Opening Résumé…", c: "ok" });
      later(() => os.open("resume"));
    } else if (c.startsWith("open ")) {
      const name = c.slice(5).trim();
      const p = projects.find((x) => x.slug === name || x.name.toLowerCase() === name.toLowerCase());
      if (p) {
        out.push({ t: `Launching ${p.name}…`, c: "ok" });
        later(() => os.open(`project:${p.slug}`));
      } else out.push({ t: `open: no such project: ${name}. Try ls`, c: "err" });
    } else if (c === "sudo rm -rf /") out.push({ t: "Nice try.", c: "err" });
    else if (c) out.push({ t: `zsh: command not found: ${c} (try help)`, c: "err" });
    setHist((h) => [...h, ...out].slice(-200));
    if (c) setPast((p) => [c, ...p]);
    setPtr(-1);
  };

  return (
    <div className="term" onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}>
      {hist.map((l, i) => (
        <div key={i} className={`term-l ${l.c ?? ""}`}>{l.t}</div>
      ))}
      <label className="term-in">
        <span className="ok">visitor ~ %</span>
        <input
          value={cmd}
          aria-label="Terminal command"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          onChange={(e) => setCmd(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              run(cmd);
              setCmd("");
            } else if (e.key === "ArrowUp" && past.length) {
              const n = Math.min(ptr + 1, past.length - 1);
              setPtr(n);
              setCmd(past[n]);
            } else if (e.key === "ArrowDown") {
              const n = Math.max(ptr - 1, -1);
              setPtr(n);
              setCmd(n < 0 ? "" : past[n]);
            }
          }}
        />
      </label>
      <div className="term-chips">
        {["help", "whoami", "ls", "socials", "sudo hire me"].map((c) => (
          <button key={c} onClick={() => run(c)}>{c}</button>
        ))}
      </div>
      <div ref={end} />
    </div>
  );
}
