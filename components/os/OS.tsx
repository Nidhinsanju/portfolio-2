"use client";

import { useCallback, useEffect, useState } from "react";
import { getApp, type AppId } from "@/lib/apps";
import { site } from "@/content/site";
import { OSProvider, useOS } from "./store";
import { Desktop } from "./Desktop";
import { Phone } from "./Phone";

function useIsPhone() {
  const [v, setV] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setV(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return v;
}

/** Keeps the address bar and tab title in step with the front window. */
function UrlSync() {
  const os = useOS();
  useEffect(() => {
    const meta = os.front ? getApp(os.front) : null;
    const path = meta ? meta.route : "/";
    if (window.location.pathname !== path) window.history.replaceState(null, "", path);
    document.title = meta ? `${meta.title} · ${site.name}` : `${site.name} — ${site.role}`;
  }, [os.front]);
  return null;
}

function Boot({ onDone }: { onDone: () => void }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("booted");
    const ms = still || seen ? 150 : 1300;
    sessionStorage.setItem("booted", "1");
    const a = setTimeout(() => setOut(true), ms);
    const b = setTimeout(onDone, ms + 400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [onDone]);
  return (
    <div className={`boot ${out ? "out" : ""}`} aria-hidden="true">
      <svg width="64" height="64" viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="7" fill="none" stroke="#fff" strokeWidth="1.2" />
        <path d="M8 1a7 7 0 0 1 0 14z" fill="#fff" />
      </svg>
      <div className="boot-bar"><span /></div>
    </div>
  );
}

export function OS({ initial }: { initial: AppId[] }) {
  const phone = useIsPhone();
  const [booted, setBooted] = useState(false);
  const done = useCallback(() => setBooted(true), []);
  return (
    <OSProvider initial={initial}>
      <UrlSync />
      {phone ? <Phone /> : <Desktop />}
      {(!booted || phone === null) && <Boot onDone={done} />}
    </OSProvider>
  );
}
