import { projects, site } from "@/content/site";

export type AppId = string; // "finder" | "notes" | ... | `project:${slug}`

export type AppMeta = {
  id: AppId;
  title: string;
  /** Short description, used for SEO and Spotlight. */
  description: string;
  route: string;
  size: { w: number; h: number };
  inDock: boolean;
  color?: string;
};

const core: AppMeta[] = [
  { id: "finder", title: "Projects", description: `All projects by ${site.name}.`, route: "/apps/finder", size: { w: 940, h: 580 }, inDock: true },
  { id: "browser", title: site.browserName, description: `${site.name} on GitHub and LinkedIn, plus what they read in AI.`, route: "/apps/browser", size: { w: 980, h: 620 }, inDock: true },
  { id: "gazette", title: "The Gazette", description: `Stories, wins and writing by ${site.name}, as a noir newspaper.`, route: "/apps/gazette", size: { w: 1060, h: 680 }, inDock: true },
  { id: "uncharted", title: "Uncharted", description: `The career journey of ${site.name}, as a map you explore.`, route: "/apps/uncharted", size: { w: 1080, h: 640 }, inDock: true },
  { id: "notes", title: "Notes", description: `About ${site.name}.`, route: "/apps/notes", size: { w: 560, h: 380 }, inDock: true },
  { id: "terminal", title: "Terminal", description: "A terminal with a few hidden commands.", route: "/apps/terminal", size: { w: 620, h: 380 }, inDock: true },
  { id: "mail", title: "Mail", description: `Contact ${site.name}.`, route: "/apps/mail", size: { w: 560, h: 460 }, inDock: true },
  { id: "studio", title: "Studio", description: `Freelance client work by ${site.name}: live websites built independently.`, route: "/apps/studio", size: { w: 980, h: 640 }, inDock: false },
  { id: "resume", title: "Résumé", description: `The one-page résumé of ${site.name}.`, route: "/apps/resume", size: { w: 720, h: 640 }, inDock: true },
];

const projectApps: AppMeta[] = projects.map((p) => ({
  id: `project:${p.slug}`,
  title: p.name,
  description: p.summary,
  route: `/projects/${p.slug}`,
  size: { w: 900, h: 600 },
  inDock: false,
  color: p.color,
}));

export const apps: AppMeta[] = [...core, ...projectApps];

export const getApp = (id: AppId) => apps.find((a) => a.id === id);

export const appFromPath = (path: string): AppId | null => {
  const hit = apps.find((a) => a.route === path);
  return hit ? hit.id : null;
};
