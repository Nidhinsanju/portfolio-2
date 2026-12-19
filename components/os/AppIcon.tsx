import { getApp, type AppId } from "@/lib/apps";

/** Original app icons, drawn in the spirit of a desktop OS (no third-party artwork). */
export function AppIcon({ id, size = 54 }: { id: AppId; size?: number }) {
  const r = Math.round(size * 0.235);
  const box: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: r,
    display: "grid",
    placeItems: "center",
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,.25), inset 0 0 0 1px rgba(255,255,255,.12)",
    flex: "none",
  };
  const s = size / 54;

  switch (id) {
    case "finder":
      return (
        <span style={{ ...box, background: "linear-gradient(#3b9bff,#1667e0)" }}>
          <svg width={34 * s} height={27 * s} viewBox="0 0 76 60" aria-hidden="true">
            <path d="M2 10a6 6 0 0 1 6-6h20l6 7h34a6 6 0 0 1 6 6v35a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="#fff" />
          </svg>
        </span>
      );
    case "browser":
      return (
        <span style={{ ...box, background: "#fff" }}>
          <svg width={40 * s} height={40 * s} viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#0f7bff" />
            <circle cx="20" cy="20" r="18" fill="none" stroke="#fff" strokeWidth="1" opacity=".5" strokeDasharray="1 3" />
            <path d="M27 13 L22 22 L13 27 L18 18 Z" fill="#fff" />
            <path d="M27 13 L22 22 L18 18 Z" fill="#ff4d4d" />
          </svg>
        </span>
      );
    case "gazette":
      return (
        <span style={{ ...box, background: "#e7e3d9" }}>
          {/* A folded newspaper, drawn rather than typed, so the dock needs no newspaper font. */}
          <svg width={36 * s} height={36 * s} viewBox="0 0 36 36" aria-hidden="true">
            <path d="M5 7h22v21a2 2 0 0 0 2 2H7a2 2 0 0 1-2-2z" fill="#fbf8f1" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M27 12h4v16a2 2 0 0 1-4 0" fill="#fbf8f1" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M8.5 10.5h15" stroke="#111" strokeWidth="2.6" />
            <rect x="8.5" y="14" width="7" height="6" fill="#111" />
            <path d="M18 14.5h5.5M18 17h5.5M18 19.5h5.5M8.5 23h15M8.5 25.5h15" stroke="#111" strokeWidth="1.1" />
          </svg>
        </span>
      );
    case "notes":
      return (
        <span style={{ ...box, background: "#fff", display: "flex", flexDirection: "column" }}>
          <span style={{ height: "26%", width: "100%", background: "#ffd54a" }} />
          <span style={{ flex: 1, width: "100%", background: "repeating-linear-gradient(#fff 0 8px,#e3e3e3 8px 9px)" }} />
        </span>
      );
    case "terminal":
      return (
        <span style={{ ...box, background: "#1c1c1e", color: "#fff", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontWeight: 700, fontSize: 16 * s }}>
          &gt;_
        </span>
      );
    case "mail":
      return (
        <span style={{ ...box, background: "linear-gradient(#5fb4ff,#2a86f5)" }}>
          <svg width={32 * s} height={24 * s} viewBox="0 0 32 24" aria-hidden="true">
            <rect x="1" y="1" width="30" height="22" rx="3" fill="#fff" />
            <path d="M2 3l14 10L30 3" fill="none" stroke="#2a86f5" strokeWidth="2" />
          </svg>
        </span>
      );
    case "resume":
      return (
        <span style={{ ...box, background: "#f5f5f7", color: "#d93025", fontWeight: 800, fontSize: 15 * s }}>CV</span>
      );
    case "studio":
      return (
        <span style={{ ...box, background: "linear-gradient(160deg,#f7f3ea,#d9d2c3)" }}>
          <svg width={40 * s} height={40 * s} viewBox="0 0 40 40" aria-hidden="true">
            <rect x="5" y="9" width="30" height="22" rx="4" fill="#2b2b2e" />
            <rect x="7" y="11" width="26" height="12" rx="2" fill="#3a3a3f" />
            <path d="M9 27h14" stroke="#77777f" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="30" cy="27" r="1.8" fill="#ff7a45" />
            <path d="M10 15h20M10 19h12" stroke="#55555c" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      );
    case "spotlight":
      return (
        <span style={{ ...box, background: "#8e8e93" }}>
          <svg width={26 * s} height={26 * s} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="5" fill="none" stroke="#fff" strokeWidth="1.8" />
            <path d="M11 11l4 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      );
    default: {
      const meta = getApp(id);
      const initials = (meta?.title ?? "?").split(" ").map((w) => w[0]).join("").slice(0, 2);
      return (
        <span style={{ ...box, background: meta?.color ?? "#555", color: "#fff", fontWeight: 800, fontSize: 18 * s, letterSpacing: "-.02em" }}>
          {initials}
        </span>
      );
    }
  }
}

/**
 * Folder icons. Company folders are classic blue with a briefcase mark;
 * the Personal Lab folder is violet with a flask, so work and experiments
 * never look alike.
 */
export function FolderIcon({ kind, size = 64 }: { kind: "work" | "personal"; size?: number }) {
  const work = kind === "work";
  const back = work ? "#4aa3ff" : "#9b7bff";
  const front = work ? "#76bbff" : "#b9a2ff";
  const mark = work ? "#2f7fd6" : "#7656e0";
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 80 64" aria-hidden="true" style={{ flex: "none", filter: "drop-shadow(0 2px 4px rgba(0,0,0,.25))" }}>
      <path d="M4 12a6 6 0 0 1 6-6h20l6 6h34a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill={back} />
      <rect x="4" y="19" width="72" height="41" rx="6" fill={front} />
      {work ? (
        <g fill="none" stroke={mark} strokeWidth="2.6" strokeLinejoin="round" opacity=".85">
          <rect x="29" y="32" width="22" height="16" rx="2.5" />
          <path d="M35 32v-3h10v3M29 39h22" />
        </g>
      ) : (
        <g fill="none" stroke={mark} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" opacity=".85">
          <path d="M36 28v8l-7 11a2 2 0 0 0 2 3h18a2 2 0 0 0 2-3l-7-11v-8M34 28h12" />
          <path d="M32 43h16" />
        </g>
      )}
    </svg>
  );
}
