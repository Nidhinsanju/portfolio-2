"use client";

import { useState } from "react";
import { site } from "@/content/site";

/**
 * Opens the visitor's own email app with the message filled in (mailto),
 * so no server, API key or form service is needed.
 */
export default function Mail() {
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("Let's build something together");
  const [body, setBody] = useState(`Hi ${site.name},\n\nI saw your portfolio and…`);
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    body + (from ? `\n\n— ${from}` : ""),
  )}`;
  return (
    <form className="mail" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
      <div className="mail-bar">
        <b>New Message</b>
        <button type="submit" className="btn-primary">Send</button>
      </div>
      <div className="mail-row"><span>To:</span> <b>{site.name}</b> &lt;{site.email}&gt;</div>
      <label className="mail-row"><span>From:</span><input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Your name" /></label>
      <label className="mail-row"><span>Subject:</span><input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
      <textarea aria-label="Message" value={body} onChange={(e) => setBody(e.target.value)} />
      <div className="mail-foot">Send opens your email app with this message ready to go.</div>
    </form>
  );
}
