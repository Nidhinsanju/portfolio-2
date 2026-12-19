"use client";

import { Component } from "react";
import dynamic from "next/dynamic";
import type { AppId } from "@/lib/apps";

const Loading = () => <div className="app-loading">Opening…</div>;

// Each app is its own chunk: it only downloads when it is opened.
const Finder = dynamic(() => import("./Finder"), { loading: Loading });
const Notes = dynamic(() => import("./Notes"), { loading: Loading });
const Terminal = dynamic(() => import("./Terminal"), { loading: Loading });
const Mail = dynamic(() => import("./Mail"), { loading: Loading });
const Resume = dynamic(() => import("./Resume"), { loading: Loading });
const Browser = dynamic(() => import("./Browser"), { loading: Loading });
const Gazette = dynamic(() => import("./Gazette"), { loading: Loading });
const Uncharted = dynamic(() => import("./Uncharted"), { loading: Loading });
const Studio = dynamic(() => import("./Studio"), { loading: Loading });
const ProjectApp = dynamic(() => import("./ProjectApp"), { loading: Loading });

/** If one app throws, only its window shows an error: the rest of the OS keeps running. */
class AppBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.error("App crashed:", err);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="app-crash">
        <b>This app quit unexpectedly.</b>
        <button className="btn-primary" onClick={() => this.setState({ failed: false })}>Reopen</button>
      </div>
    );
  }
}

export function AppContent({ id }: { id: AppId }) {
  return <AppBoundary key={id}><AppSwitch id={id} /></AppBoundary>;
}

function AppSwitch({ id }: { id: AppId }) {
  if (id.startsWith("project:")) return <ProjectApp slug={id.slice(8)} />;
  switch (id) {
    case "finder": return <Finder />;
    case "notes": return <Notes />;
    case "terminal": return <Terminal />;
    case "mail": return <Mail />;
    case "resume": return <Resume />;
    case "browser": return <Browser />;
    case "gazette": return <Gazette />;
    case "uncharted": return <Uncharted />;
    case "studio": return <Studio />;
    default: return <div className="app-loading">Unknown app</div>;
  }
}
