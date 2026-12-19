"use client";

import { useRef } from "react";
import { projects } from "@/content/site";
import { getApp } from "@/lib/apps";
import { useOS, type Win } from "./store";
import { AppContent } from "@/components/apps/registry";

const DARK = new Set(["terminal", "gazette"]);

export function Window({ win }: { win: Win }) {
  const os = useOS();
  const meta = getApp(win.id);
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const size = useRef<{ sx: number; sy: number; ow: number; oh: number } | null>(null);
  const front = os.front === win.id;
  const dark = DARK.has(win.id) || projects.find((p) => `project:${p.slug}` === win.id)?.theme.style === "terminal";

  const style: React.CSSProperties = win.maximized
    ? { left: 0, top: 30, width: "100%", height: "calc(100% - 30px - 86px)", zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };

  return (
    <section
      className={`win ${front ? "is-front" : ""} ${dark ? "is-dark" : ""}`}
      style={{ ...style, display: win.minimized ? "none" : undefined }}
      onPointerDown={() => os.focus(win.id)}
      aria-label={meta?.title}
    >
      <header
        className="win-bar"
        onDoubleClick={() => os.maximize(win.id)}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button") || win.maximized) return;
          drag.current = { sx: e.clientX, sy: e.clientY, ox: win.x, oy: win.y };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const x = d.ox + e.clientX - d.sx;
          const y = Math.max(30, d.oy + e.clientY - d.sy);
          os.move(win.id, Math.round(x), Math.round(y));
        }}
        onPointerUp={() => (drag.current = null)}
      >
        <div className="lights">
          <button className="light close" aria-label={`Close ${meta?.title}`} title="Close" onClick={() => os.close(win.id)}>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5" /></svg>
          </button>
          <button className="light min" aria-label={`Minimise ${meta?.title}`} title="Minimise" onClick={() => os.minimize(win.id)}>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.8 6h6.4" /></svg>
          </button>
          <button className="light max" aria-label={`${win.maximized ? "Restore" : "Expand"} ${meta?.title}`} title={win.maximized ? "Restore" : "Expand"} onClick={() => os.maximize(win.id)}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              {win.maximized ? (
                <path className="fill" d="M6.6 5.4V2.4l3 3zM5.4 6.6v3l-3-3z" />
              ) : (
                <path className="fill" d="M3.2 3.2h4.2L3.2 7.4zM8.8 8.8H4.6l4.2-4.2z" />
              )}
            </svg>
          </button>
        </div>
        <span className="win-title">{meta?.title}</span>
      </header>
      <div className="win-body">
        <AppContent id={win.id} />
      </div>
      {!win.maximized && (
        <span
          className="win-resize"
          aria-hidden="true"
          onPointerDown={(e) => {
            e.stopPropagation();
            size.current = { sx: e.clientX, sy: e.clientY, ow: win.w, oh: win.h };
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = size.current;
            if (!d) return;
            os.resize(win.id, Math.max(360, d.ow + e.clientX - d.sx), Math.max(240, d.oh + e.clientY - d.sy));
          }}
          onPointerUp={() => (size.current = null)}
        />
      )}
    </section>
  );
}
