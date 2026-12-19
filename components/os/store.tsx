"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { getApp, type AppId } from "@/lib/apps";

export type Win = {
  id: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

type State = { wins: Win[]; top: number; front: AppId | null; spotlight: boolean; /** Folder open in the Projects window (null = all folders). */ folder: string | null };

type Action =
  | { t: "open"; id: AppId; vw: number; vh: number }
  | { t: "close"; id: AppId }
  | { t: "focus"; id: AppId }
  | { t: "minimize"; id: AppId }
  | { t: "maximize"; id: AppId }
  | { t: "move"; id: AppId; x: number; y: number }
  | { t: "resize"; id: AppId; w: number; h: number }
  | { t: "spotlight"; on: boolean }
  | { t: "folder"; id: string | null }
  | { t: "fit"; vw: number; vh: number };

function place(id: AppId, count: number, vw: number, vh: number) {
  const meta = getApp(id);
  const w = Math.min(meta?.size.w ?? 700, vw - 40);
  const h = Math.min(meta?.size.h ?? 460, vh - 140);
  const x = Math.max(20, Math.round((vw - w) / 2) + (count % 5) * 28 - 56);
  const y = Math.max(40, Math.round((vh - 100 - h) / 2) + (count % 5) * 24 - 24);
  return { x, y, w, h };
}

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case "open": {
      const top = s.top + 1;
      const ex = s.wins.find((w) => w.id === a.id);
      if (ex) {
        return { ...s, top, front: a.id, wins: s.wins.map((w) => (w.id === a.id ? { ...w, z: top, minimized: false } : w)) };
      }
      const win: Win = { id: a.id, ...place(a.id, s.wins.length, a.vw, a.vh), z: top, minimized: false, maximized: false };
      return { ...s, top, front: a.id, wins: [...s.wins, win] };
    }
    case "close": {
      const wins = s.wins.filter((w) => w.id !== a.id);
      const next = [...wins].filter((w) => !w.minimized).sort((p, q) => q.z - p.z)[0];
      return { ...s, wins, front: next ? next.id : null };
    }
    case "focus": {
      if (s.front === a.id) return s;
      const top = s.top + 1;
      return { ...s, top, front: a.id, wins: s.wins.map((w) => (w.id === a.id ? { ...w, z: top } : w)) };
    }
    case "minimize": {
      const wins = s.wins.map((w) => (w.id === a.id ? { ...w, minimized: true } : w));
      const next = wins.filter((w) => !w.minimized).sort((p, q) => q.z - p.z)[0];
      return { ...s, wins, front: next ? next.id : null };
    }
    case "maximize":
      return { ...s, wins: s.wins.map((w) => (w.id === a.id ? { ...w, maximized: !w.maximized } : w)) };
    case "move":
      return { ...s, wins: s.wins.map((w) => (w.id === a.id ? { ...w, x: a.x, y: a.y } : w)) };
    case "resize":
      return { ...s, wins: s.wins.map((w) => (w.id === a.id ? { ...w, w: a.w, h: a.h } : w)) };
    case "spotlight":
      return { ...s, spotlight: a.on };
    case "folder":
      return s.folder === a.id ? s : { ...s, folder: a.id };
    case "fit": {
      // Keep every window inside the visible screen (first load and window resizes).
      const wins = s.wins.map((w) => {
        const nw = Math.min(w.w, a.vw - 20);
        const nh = Math.min(w.h, a.vh - 120);
        const x = Math.max(10, Math.min(w.x, a.vw - nw - 10));
        const y = Math.max(34, Math.min(w.y, a.vh - nh - 90));
        return nw === w.w && nh === w.h && x === w.x && y === w.y ? w : { ...w, w: nw, h: nh, x, y };
      });
      return wins.every((w, i) => w === s.wins[i]) ? s : { ...s, wins };
    }
  }
}

type OS = State & {
  open: (id: AppId) => void;
  close: (id: AppId) => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  maximize: (id: AppId) => void;
  move: (id: AppId, x: number, y: number) => void;
  resize: (id: AppId, w: number, h: number) => void;
  setSpotlight: (on: boolean) => void;
  /** Show a folder in the Projects window without opening it. */
  setFolder: (id: string | null) => void;
  /** Open the Projects window at a folder (desktop folders, phone folders). */
  openFolder: (id: string | null) => void;
};

const Ctx = createContext<OS | null>(null);

export function OSProvider({ initial, children }: { initial: AppId[]; children: React.ReactNode }) {
  const [s, dispatch] = useReducer(reducer, undefined, () => {
    // Server render: open the routed app at a fixed, sensible size.
    let st: State = { wins: [], top: 1, front: null, spotlight: false, folder: null };
    for (const id of initial) st = reducer(st, { t: "open", id, vw: 1440, vh: 900 });
    return st;
  });

  const open = useCallback((id: AppId) => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
    const vh = typeof window !== "undefined" ? window.innerHeight : 900;
    dispatch({ t: "open", id, vw, vh });
  }, []);

  useEffect(() => {
    const fit = () => dispatch({ t: "fit", vw: window.innerWidth, vh: window.innerHeight });
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const api = useMemo<OS>(
    () => ({
      ...s,
      open,
      close: (id) => dispatch({ t: "close", id }),
      focus: (id) => dispatch({ t: "focus", id }),
      minimize: (id) => dispatch({ t: "minimize", id }),
      maximize: (id) => dispatch({ t: "maximize", id }),
      move: (id, x, y) => dispatch({ t: "move", id, x, y }),
      resize: (id, w, h) => dispatch({ t: "resize", id, w, h }),
      setSpotlight: (on) => dispatch({ t: "spotlight", on }),
      setFolder: (id) => dispatch({ t: "folder", id }),
      openFolder: (id) => {
        dispatch({ t: "folder", id });
        open("finder");
      },
    }),
    [s, open],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useOS() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useOS must be used inside OSProvider");
  return v;
}
