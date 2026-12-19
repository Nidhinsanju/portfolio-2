/**
 * ─────────────────────────────────────────────────────────────
 *  EVERYTHING ABOUT YOU LIVES IN THIS FILE.
 *  Replace every [bracketed] value with your real details.
 *  No other file needs to change to personalise the site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Your public domain, used for the sitemap, canonical URLs and previews. */
  url: "https://yourname.dev",
  name: "[Your Name]",
  shortName: "[YN]",
  role: "[Your Role, e.g. Full-Stack Developer]",
  location: "[City, Country]",
  email: "you@example.com",
  tagline: "I design and build [what you build] for [who you build it for].",
  available: "Open to [full-time / freelance] roles",
  resumePdf: "/resume.pdf", // drop your PDF into /public/resume.pdf
  osName: "[YN] OS",
  browserName: "Voyager",
};

/** Usernames used to fetch LIVE data in the Browser app. */
export const accounts = {
  github: "octocat", // ← your GitHub username
  leetcode: "[your-leetcode-username]",
  linkedin: "https://www.linkedin.com/in/your-handle",
  githubUrl: "https://github.com/octocat",
  leetcodeUrl: "https://leetcode.com/u/your-handle",
  /** 5th browser tab. Change label/url to Medium, X, Kaggle, Dribbble… */
  fifth: { label: "Blog", url: "https://medium.com/@your-handle", rss: "https://medium.com/feed/@your-handle" },
};

/** LinkedIn has no public API, so this tab is written by you. */
export const linkedin = {
  headline: "[Your headline, e.g. Software Engineer · React · Node · AI]",
  about:
    "[2–3 sentences about you. What you do, what you care about, what you are looking for next.]",
  experience: [
    { role: "[Job title]", company: "[Company]", period: "[2024 — Present]", text: "[One line on impact.]" },
    { role: "[Job title]", company: "[Company]", period: "[2022 — 2024]", text: "[One line on impact.]" },
  ],
  education: [{ school: "[University]", degree: "[Degree, field]", period: "[2018 — 2022]" }],
  skills: ["React", "TypeScript", "Node.js", "Python", "UI Design", "System Design"],
};

/** Saved LeetCode numbers, shown if the live fetch fails. */
export const leetcodeFallback = { solved: 0, easy: 0, medium: 0, hard: 0, ranking: 0 };

/** Feeds for the "What I'm reading in AI" tab (RSS / Atom). */
export const aiFeeds = [
  "https://hnrss.org/newest?q=AI+OR+LLM&points=50",
  "https://huggingface.co/blog/feed.xml",
];

export type Theme = {
  bg: string;
  ink: string;
  accent: string;
  font: "grotesk" | "serif" | "mono";
  style: "brutal" | "soft" | "terminal" | "editorial";
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  links: { live?: string; code?: string };
  theme: Theme;
  /** Icon colour in the dock / Finder. */
  color: string;
};

/** Each project becomes its own app with its own theme. Add or remove freely. */
export const projects: Project[] = [
  {
    slug: "project-alpha",
    name: "Project Alpha",
    year: "[2025]",
    kind: "Web app",
    summary: "[One line: what it is and who it's for.]",
    problem: "[What was broken or missing before this existed?]",
    approach: "[What you designed / built, and the key decision that made it work.]",
    outcome: "[What changed because of it — users, speed, revenue, a lesson.]",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    links: { live: "https://example.com", code: "https://github.com" },
    theme: { bg: "#fff4e0", ink: "#1b1b1b", accent: "#ff5a1f", font: "grotesk", style: "brutal" },
    color: "#ff5a1f",
  },
  {
    slug: "project-beta",
    name: "Project Beta",
    year: "[2024]",
    kind: "Mobile app",
    summary: "[One line: what it is and who it's for.]",
    problem: "[What was broken or missing before this existed?]",
    approach: "[What you designed / built, and the key decision that made it work.]",
    outcome: "[What changed because of it.]",
    stack: ["React Native", "Firebase"],
    links: { live: "https://example.com" },
    theme: { bg: "#eef1ff", ink: "#1a1d3a", accent: "#5b6cff", font: "serif", style: "soft" },
    color: "#5b6cff",
  },
  {
    slug: "project-gamma",
    name: "Project Gamma",
    year: "[2024]",
    kind: "AI tool / CLI",
    summary: "[One line: what it is and who it's for.]",
    problem: "[What was broken or missing before this existed?]",
    approach: "[What you designed / built, and the key decision that made it work.]",
    outcome: "[What changed because of it.]",
    stack: ["Python", "FastAPI", "LLMs"],
    links: { code: "https://github.com" },
    theme: { bg: "#0c120c", ink: "#c8f7c5", accent: "#39ff88", font: "mono", style: "terminal" },
    color: "#1fae5b",
  },
];

/** Notes app (About). */
export const notes = [
  { title: "About me", body: `Hi, I'm ${site.name}.\n${site.tagline}\nBased in ${site.location}.` },
  { title: "Currently", body: "Building [current project].\nReading [a book].\nLearning [a new skill]." },
  { title: "Fun facts", body: "This site is a tiny operating system.\nTry `sudo hire me` in the Terminal." },
];

/** The Gazette (noir newspaper app) — your writing, press, achievements. */
export const gazette = {
  lead: {
    kicker: "Case closed · Lead story",
    headline: "[Your biggest win] — the full story",
    deck: "[One sentence teaser for your most impressive achievement or write-up.]",
    body: "[A short paragraph. Where it started, what went wrong, how you solved it.]",
    caseNo: "001",
    file: "[Longer write-up of this story. Shown typewriter-style when visitors open the case file.]",
  },
  stories: [
    { headline: "[Hackathon / award / talk]", text: "[Two lines on what happened.]", file: "[The longer story.]", caseNo: "002" },
    { headline: "[Blog post title]", text: "[Two lines on what it's about.]", file: "[Summary + link to the post.]", caseNo: "003" },
  ],
  notebook: ["design", "frontend", "backend", "AI / ML"],
};

/** Uncharted (map game) — your CAREER JOURNEY, not projects. */
export const journey = [
  { id: "camp", kind: "Camp · Start", title: "Where it began", text: "[How you got into tech.]" },
  { id: "school", kind: "Academy · Education", title: "[University]", text: "[Degree, and the one thing it taught you.]" },
  { id: "job1", kind: "Outpost · First job", title: "[Company]", text: "[Role and what you shipped.]" },
  { id: "skills", kind: "Library · Skills", title: "The library", text: "[Your core skills and how you learned them.]" },
  { id: "job2", kind: "Fortress · Current role", title: "[Company]", text: "[Role and impact.]" },
  { id: "summit", kind: "Summit · What's next", title: "You made it", text: "[What you want to do next — and a nudge to contact you.]" },
];
