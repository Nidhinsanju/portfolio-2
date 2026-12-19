/**
 * ─────────────────────────────────────────────────────────────
 *  EVERYTHING ABOUT YOU LIVES IN THIS FILE.
 *  Replace every [bracketed] value with your real details.
 *  No other file needs to change to personalise the site.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Your public domain, used for the sitemap, canonical URLs and previews. */
  url: "https://yourname.dev", // ← change to your real domain once you have one
  name: "Nidhin Sanju K",
  shortName: "NS",
  role: "Full Stack Developer",
  location: "Coimbatore, India",
  email: "nidhinsanjuk@gmail.com",
  tagline: "I build web and mobile apps with React, Next.js and React Native, plus backend APIs in Node.js and Express.",
  available: "Open to new opportunities", // ← edit if you want to be more specific
  resumePdf: "/resume.pdf",
  osName: "Nidhin OS",
  browserName: "Voyager",
};

/** Usernames used to fetch LIVE data in the Browser app. */
export const accounts = {
  github: "Nidhinsanju",
  linkedin: "https://www.linkedin.com/in/nidhin-sanju-developer",
  githubUrl: "https://github.com/Nidhinsanju",
};

/** LinkedIn has no public API, so this tab is written by you. */
export const linkedin = {
  headline: "Software Engineer at Boolean & Beyond · React · Next.js · React Native · Node.js",
  about:
    "Full Stack Developer with 2.7+ years of experience building web and mobile apps with React, Next.js, React Native and TypeScript, plus backend APIs in Node.js and Express. I've worked on a Shopify-based booking and checkout platform, admin panels, a news app's backend and a Visitor Management System, and I'm comfortable with Redux Toolkit, custom hooks, RBAC, Core Web Vitals and CI/CD on AWS Amplify.",
  experience: [
    {
      role: "Software Engineer",
      company: "Boolean & Beyond",
      period: "Jan 2025 — Present",
      text: "Built a Next.js + Sanity marketing site with CI/CD that cut developer dependency by 70%, co-developed a headless Shopify booking platform, developed the Aggrow B2B trading app in React Native, and cut repeat API calls by 60%.",
    },
    {
      role: "Frontend Developer",
      company: "Sumadhura Infracon",
      period: "Mar 2024 — Dec 2024",
      text: "Led the frontend of a Visitor Management System in React + Redux (60% less manual record handling), built D3.js charts and a lead-capture kiosk (70% less manual form filling).",
    },
  ],
  education: [
    { school: "Dr. G.R. Damodaran College of Science", degree: "Master of Computer Applications (MCA)", period: "2023" },
    { school: "Sri Krishna College of Arts and Science", degree: "B.Sc. Computer Science", period: "2021" },
  ],
  skills: [
    "JavaScript", "TypeScript", "React.js", "Next.js", "React Native", "Node.js", "Express.js", "GraphQL",
    "MongoDB", "MySQL", "Redux Toolkit", "React Query", "Tailwind CSS", "Sanity CMS", "Shopify Storefront API",
    "D3.js", "react-three-fiber", "Gemini API", "Model Context Protocol (MCP)", "AWS Amplify",
  ],
};


/** Feeds for the "What I'm reading in AI" tab (RSS / Atom). */
export const aiFeeds = [
  "https://hnrss.org/newest?q=AI+OR+LLM&points=50", // Hacker News: AI stories people upvoted
  "https://techcrunch.com/category/artificial-intelligence/feed/", // AI industry news, several a day
  "https://huggingface.co/blog/feed.xml", // open-source models and research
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
  /** Which folder it lives in: a company id or "personal-lab" (see `groups`). */
  group: string;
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

/** Folders in the Projects window and on the desktop. Work = one per company. */
export type Group = {
  id: string;
  name: string;
  kind: "work" | "personal";
  role?: string;
  period?: string;
  blurb: string;
};

export const groups: Group[] = [
  {
    id: "boolean-and-beyond",
    name: "Boolean & Beyond",
    kind: "work",
    role: "Software Engineer",
    period: "Jan 2025 — Present",
    blurb: "Web and mobile projects in Next.js, React, React Native, Shopify and Sanity, plus backend REST APIs in Node.js.",
  },
  {
    id: "sumadhura-infracon",
    name: "Sumadhura Infracon",
    kind: "work",
    role: "Frontend Developer",
    period: "Mar 2024 — Dec 2024",
    blurb: "Internal tools in React and Redux for a real-estate company.",
  },
  {
    id: "personal-lab",
    name: "Personal Lab",
    kind: "personal",
    blurb: "Side projects and experiments, built on my own time to explore AI and 3D.",
  },
];

/** Each project becomes its own app with its own theme. Add or remove freely. */
export const projects: Project[] = [
  {
    slug: "ai-home-planner",
    group: "personal-lab",
    name: "AI Home Planner",
    year: "Personal project",
    kind: "Vastu 3D floor planner",
    summary: "A 2D and 3D floor-plan editor that checks room layouts against Vastu rules, with an AI assistant you can talk to in plain English.",
    problem: "Planning a home around Vastu rules means checking every room's position by hand, and floor-plan tools don't know those rules.",
    approach: "Built a 2D/3D editor with Next.js, React Three Fiber and MongoDB. An AI assistant on the Gemini API turns requests like “add a bedroom on the east side” into JSON actions that update the plan.",
    outcome: "Model responses are validated on the backend before they touch the plan, with prompt-injection checks tested against adversarial inputs.",
    stack: ["Next.js", "React Three Fiber", "MongoDB", "Gemini API"],
    links: { live: "https://home-planner-murex-phi.vercel.app", code: "https://github.com/Nidhinsanju/Home-planner" },
    theme: { bg: "#eef1ff", ink: "#1a1d3a", accent: "#5b6cff", font: "serif", style: "soft" },
    color: "#5b6cff",
  },
  {
    slug: "mcp-server",
    group: "personal-lab",
    name: "MCP Server",
    year: "Personal project",
    kind: "Smart AI gateway for IDEs",
    summary: "A TypeScript MCP server that sends only selected prompts to premium LLMs and proposes file edits for approval.",
    problem: "Sending every IDE prompt to a premium LLM is wasteful, and letting a model edit files directly is risky.",
    approach: "Built a Model Context Protocol server in TypeScript that routes only selected prompts to premium models.",
    outcome: "File edits come back as proposals that you approve before anything changes.",
    stack: ["TypeScript", "Model Context Protocol", "LLMs"],
    links: { code: "https://github.com/Nidhinsanju/MCP-server.01" },
    theme: { bg: "#0c120c", ink: "#c8f7c5", accent: "#39ff88", font: "mono", style: "terminal" },
    color: "#1fae5b",
  },
  {
    slug: "storage-booking-platform",
    group: "boolean-and-beyond",
    name: "Storage Booking",
    year: "Boolean & Beyond",
    kind: "Headless e-commerce",
    summary: "A headless self-storage booking platform where customers pick a unit size, see live pricing and book in under 5 minutes.",
    problem: "Customers needed to pick a storage unit size, see live pricing and book online, with VAT, discounts and volume pricing managed in Shopify.",
    approach: "Co-developed the platform with Next.js, TypeScript and the Shopify Storefront GraphQL API, with VAT, discounts and volume pricing managed in Shopify.",
    outcome: "Customers pick a unit size, see live pricing and book in under 5 minutes.",
    stack: ["Next.js", "TypeScript", "Shopify Storefront API", "GraphQL"],
    links: {},
    theme: { bg: "#fff4e0", ink: "#1b1b1b", accent: "#ff5a1f", font: "grotesk", style: "brutal" },
    color: "#ff5a1f",
  },
  {
    slug: "aggrow",
    group: "boolean-and-beyond",
    name: "Aggrow",
    year: "Boolean & Beyond",
    kind: "B2B commodity trading · Android & iOS",
    summary: "A B2B commodity-trading app for Android and iOS, with a dashboard for channel partners.",
    problem: "A B2B commodity-trading business needed an app on Android and iOS, and a dashboard for its channel partners.",
    approach: "Developed the Aggrow app in React Native for Android and iOS and its channel-partner dashboard in React, and defined the API contracts with the backend team.",
    outcome: "Aggrow on Android and iOS, a React dashboard for channel partners, and API contracts agreed with the backend team.",
    stack: ["React Native", "React", "Android", "iOS"],
    links: {},
    theme: { bg: "#f3f1e7", ink: "#1d2a1a", accent: "#3f7d20", font: "grotesk", style: "editorial" },
    color: "#3f7d20",
  },
  {
    slug: "storage-marketing-site",
    group: "boolean-and-beyond",
    name: "Storage Marketing Site",
    year: "Boolean & Beyond",
    kind: "Marketing website · CMS",
    summary: "The marketing website for a Netherlands-based storage company, built with Next.js and Sanity CMS.",
    problem: "Editors needed to publish without a deploy, and the site needed strong Core Web Vitals and SEO.",
    approach: "Built it with Next.js and Sanity CMS, using catch-all dynamic routes so editors publish without a deploy, and CI/CD on Bitbucket Pipelines and AWS Amplify. Improved Core Web Vitals and SEO with Lighthouse, PageSpeed Insights and Screaming Frog, and set up Google Tag Manager to track the booking funnel.",
    outcome: "Developer dependency cut by 70%, and repeat Sanity API calls cut by 60% with Next.js Data Cache.",
    stack: ["Next.js", "Sanity CMS", "AWS Amplify", "Bitbucket Pipelines", "Google Tag Manager"],
    links: {},
    theme: { bg: "#ecf6f4", ink: "#0f2e2a", accent: "#0f766e", font: "serif", style: "editorial" },
    color: "#0f766e",
  },
  {
    slug: "admin-platform",
    group: "boolean-and-beyond",
    name: "Admin Platform",
    year: "Boolean & Beyond",
    kind: "React admin panel",
    summary: "A React admin platform, maintained and extended with reusable components and custom CRUD hooks.",
    problem: "The admin platform needed new features, and its search needed fewer API calls and no stale results.",
    approach: "Maintained and extended the platform with reusable components and custom CRUD hooks, and added debounced search with AbortController.",
    outcome: "About 40% fewer API calls, and no more stale search results.",
    stack: ["React", "Custom hooks", "AbortController"],
    links: {},
    theme: { bg: "#f2f2f2", ink: "#111111", accent: "#e11d48", font: "grotesk", style: "brutal" },
    color: "#e11d48",
  },
  {
    slug: "news-app-backend",
    group: "boolean-and-beyond",
    name: "News App Backend",
    year: "Boolean & Beyond",
    kind: "REST API",
    summary: "Maintained and added features to a news app's backend REST APIs, using Node.js, Express and MySQL.",
    problem: "A news app's backend needed ongoing maintenance and new features.",
    approach: "Maintained the REST APIs and added features using Node.js, Express and MySQL.",
    outcome: "New features added to the news app's backend REST APIs.",
    stack: ["Node.js", "Express", "MySQL", "REST APIs"],
    links: {},
    theme: { bg: "#14110a", ink: "#f5e6c4", accent: "#ffb000", font: "mono", style: "terminal" },
    color: "#c98a00",
  },
  {
    slug: "visitor-management-system",
    group: "sumadhura-infracon",
    name: "Visitor Management System",
    year: "Sumadhura Infracon",
    kind: "Web app · Dashboard",
    summary: "A Visitor Management System built in React and Redux, with D3.js charts for management.",
    problem: "Visitor records were handled by hand.",
    approach: "Led the frontend in React + Redux, and built D3.js charts so management could see visitor statistics.",
    outcome: "60% less manual record handling.",
    stack: ["React", "Redux", "D3.js"],
    links: {},
    theme: { bg: "#fdf2f8", ink: "#3b0a24", accent: "#be185d", font: "serif", style: "soft" },
    color: "#be185d",
  },
  {
    slug: "lead-capture-kiosk",
    group: "sumadhura-infracon",
    name: "Lead-capture Kiosk",
    year: "Sumadhura Infracon",
    kind: "Interactive kiosk",
    summary: "An interactive kiosk that captures pre-sales enquiries.",
    problem: "Pre-sales enquiries meant filling in forms by hand.",
    approach: "Built an interactive lead-capture kiosk for pre-sales enquiries.",
    outcome: "70% less manual form filling.",
    stack: [],
    links: {},
    theme: { bg: "#fff7d6", ink: "#1b1b1b", accent: "#d97706", font: "grotesk", style: "brutal" },
    color: "#d97706",
  },
];

/** Notes app (About). */
export const notes = [
  { title: "About me", body: `Hi, I'm ${site.name}.\n${site.tagline}\nBased in ${site.location}.` },
  { title: "Currently", body: "Software Engineer at Boolean & Beyond.\nBuilding with Next.js, Sanity CMS and Shopify.\nExploring AI tooling: Gemini API and MCP." },
  { title: "Fun facts", body: "This site is a tiny operating system.\nTry `sudo hire me` in the Terminal." },
];

/**
 * The Gazette (noir newspaper app): one page per project at the current company.
 * Every line in `facts` restates the Software Engineer résumé; nothing else.
 * `slug` links each page to its project app (see `projects`).
 */
export type GazettePage = {
  slug: string;
  headline: string;
  deck: string;
  /** Big numbers for the page. Only figures that appear on the résumé. */
  figures: { value: string; label: string }[];
  facts: string[];
};

export const gazette = {
  company: "boolean-and-beyond",
  notebook: ["React · Next.js", "React Native", "Node.js · Express", "AI · Gemini · MCP"],
  pages: [
    {
      slug: "storage-booking-platform",
      headline: "Storage unit booked in under five minutes",
      deck: "A headless self-storage booking platform, co-developed with Next.js, TypeScript and the Shopify Storefront GraphQL API.",
      figures: [{ value: "< 5 min", label: "to pick a unit, see live pricing and book" }],
      facts: [
        "Co-developed a headless self-storage booking platform with Next.js, TypeScript and the Shopify Storefront GraphQL API.",
        "Customers pick a unit size, see live pricing and book in under 5 minutes.",
        "VAT, discounts and volume pricing are managed in Shopify.",
      ],
    },
    {
      slug: "storage-marketing-site",
      headline: "Editors publish without a deploy",
      deck: "The marketing website for a Netherlands-based storage company, built with Next.js and Sanity CMS.",
      figures: [
        { value: "70%", label: "less developer dependency" },
        { value: "60%", label: "fewer repeat Sanity API calls" },
      ],
      facts: [
        "Built the marketing website for a Netherlands-based storage company with Next.js and Sanity CMS.",
        "Catch-all dynamic routes let editors publish without a deploy.",
        "CI/CD with Bitbucket Pipelines and AWS Amplify cut developer dependency by 70%.",
        "Improved Core Web Vitals and SEO using Lighthouse, PageSpeed Insights and Screaming Frog.",
        "Cut repeat Sanity API calls by 60% with Next.js Data Cache.",
        "Set up Google Tag Manager to track the booking funnel.",
      ],
    },
    {
      slug: "admin-platform",
      headline: "Search stops chasing stale results",
      deck: "A React admin platform, maintained and extended with reusable components and custom CRUD hooks.",
      figures: [{ value: "~40%", label: "fewer API calls from search" }],
      facts: [
        "Maintained and extended a React admin platform with reusable components and custom CRUD hooks.",
        "Added debounced search with AbortController.",
        "Cut API calls by about 40% and avoided stale results.",
      ],
    },
    {
      slug: "aggrow",
      headline: "Trading app lands on Android and iOS",
      deck: "Aggrow, a B2B commodity-trading app in React Native, with a channel-partner dashboard in React.",
      figures: [],
      facts: [
        "Developed the Aggrow B2B commodity-trading app in React Native, for Android and iOS.",
        "Developed its channel-partner dashboard in React.",
        "Defined API contracts with the backend team.",
      ],
    },
    {
      slug: "news-app-backend",
      headline: "Inside the news desk's engine room",
      deck: "The backend REST APIs of a news app, maintained and extended with Node.js, Express and MySQL.",
      figures: [],
      facts: [
        "Maintained the backend REST APIs of a news app.",
        "Added features using Node.js, Express and MySQL.",
      ],
    },
  ] satisfies GazettePage[],
};


/**
 * Freelance work — shown in the Studio app (the "Freelance" drive on the desktop).
 * Kept separate from employer work and personal projects on purpose.
 * `image` lives in /public/studio. `year` is optional: leave it "" to hide it.
 */
export type Freelance = {
  slug: string;
  client: string;
  kind: string;
  year: string;
  summary: string;
  built: string;
  stack: string[];
  url: string;
  image: string;
  /** Card colours, so every client gets its own feel. */
  tone: { bg: string; ink: string };
};

export const freelance: Freelance[] = [
  {
    slug: "hyperllama",
    client: "HyperLlama",
    kind: "Creative studio website",
    year: "",
    summary: "The website for HyperLlama, an independent creative and marketing studio: bold branding, creative marketing and websites with personality.",
    built: "A space-themed, motion-heavy studio site: hero illustration, the agency's method and services, industries they work across, a client wall and a contact section, with a pause-motion control for accessibility.",
    stack: ["HTML", "CSS", "JavaScript", "Netlify"],
    url: "https://hyperllama.co/",
    image: "/studio/hyperllama.jpg",
    tone: { bg: "#0b0b0f", ink: "#f4f1ea" },
  },
  {
    slug: "gujans-paripalana",
    client: "Gujan's Paripalana",
    kind: "Senior living community website",
    year: "",
    summary: "The website for Gujan's Paripalana, a senior living and retirement community in Coimbatore.",
    built: "A Next.js site presenting the community: its facilities, each housing phase and its status, resident testimonials, a virtual tour and contact options for families planning a visit.",
    stack: ["Next.js", "React", "Vercel"],
    url: "https://www.gujansparipalana.com/",
    image: "/studio/gujans-paripalana.jpg",
    tone: { bg: "#f3ead9", ink: "#3b2a1a" },
  },
];

/** Projects in one folder, and the folder a project lives in. */
export const projectsIn = (groupId: string) => projects.filter((p) => p.group === groupId);
export const groupOf = (p: Project) => groups.find((g) => g.id === p.group);

/**
 * The Résumé app, mirroring public/resume.pdf line for line.
 * `**text**` marks the bold phrases exactly as they are bold in the PDF.
 * If you edit the PDF, edit this too so the two stay the same.
 */
export type ResumeEntry = { title: string; org?: string; right?: string; links?: { label: string; url: string }[]; bullets?: string[] };

export const resumeDoc = {
  name: "Nidhin Sanju K",
  contact: [
    { label: "+91 94867 36252" },
    { label: "Coimbatore, India" },
    { label: "nidhinsanjuk@gmail.com", url: "mailto:nidhinsanjuk@gmail.com" },
    { label: "linkedin.com/in/nidhin-sanju-developer", url: "https://www.linkedin.com/in/nidhin-sanju-developer" },
    { label: "GitHub", url: "https://github.com/Nidhinsanju" },
  ] as { label: string; url?: string }[],
  summary:
    "Full Stack Developer with **2.7+ years of experience** building web and mobile apps with **React, Next.js, React Native and TypeScript**, plus backend APIs in **Node.js and Express**. Worked on a Shopify-based booking and checkout platform, admin panels, a news app’s backend and a Visitor Management System. Comfortable with **Redux Toolkit**, custom hooks, **RBAC**, **Core Web Vitals** and CI/CD on **AWS Amplify**.",
  experience: [
    {
      title: "Software Engineer",
      org: "Boolean & Beyond",
      right: "Jan 2025 – Present",
      bullets: [
        "Built the marketing website for a Netherlands-based storage company with **Next.js and Sanity CMS**. Catch-all dynamic routes let editors publish without a deploy, and **CI/CD with Bitbucket Pipelines and AWS Amplify** cut developer dependency by **70%**.",
        "Improved **Core Web Vitals** and SEO using Lighthouse, PageSpeed Insights and Screaming Frog, and cut repeat Sanity API calls by **60%** with Next.js Data Cache. Set up **Google Tag Manager** to track the booking funnel.",
        "Maintained and extended a React admin platform with **reusable components** and custom CRUD hooks. Added debounced search with **AbortController**, cutting API calls by about **40%** and avoiding stale results.",
        "Co-developed a headless self-storage booking platform with **Next.js, TypeScript** and the **Shopify Storefront GraphQL API**. Customers pick a unit size, see live pricing and book in **under 5 minutes**, with VAT, discounts and volume pricing managed in Shopify.",
        "Maintained and added features to a news app’s backend **REST APIs** using **Node.js, Express and MySQL**.",
      ],
    },
    {
      title: "Frontend Developer",
      org: "Sumadhura Infracon",
      right: "Mar 2024 – Dec 2024",
      bullets: [
        "Led the frontend of a **Visitor Management System** in **React + Redux**, reducing manual record handling by **60%**, and built **D3.js** charts for management.",
        "Reduced UI-related production issues by **40%** through testing and debugging, and rebuilt the responsive UI with **cross-browser** support for desktop, tablet and mobile.",
        "Built an interactive **lead-capture kiosk** for pre-sales enquiries, cutting manual form filling by **70%**.",
      ],
    },
  ] as ResumeEntry[],
  skills: [
    ["Languages", "JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL"],
    ["Frontend & Mobile", "React.js, Next.js (SSR, SSG, ISR, App Router), React Native, React Navigation"],
    ["Backend", "Node.js, Express.js, REST APIs, GraphQL, MongoDB, MySQL"],
    ["State & Data", "Redux Toolkit, Context API, React Query"],
    ["Styling", "Tailwind CSS, SCSS, Styled Components, Material UI"],
    ["CMS & E-commerce", "Sanity CMS (GROQ), Shopify Storefront API, custom checkout flows"],
    ["Visualization & 3D", "Recharts, D3.js, react-three-fiber"],
    ["AI", "Gemini API, prompt engineering, Model Context Protocol (MCP)"],
    ["Tools", "Git, GitHub, Bitbucket, AWS Amplify, Vercel, Postman, Figma, Jira, Google Tag Manager"],
  ] as [string, string][],
  projects: [
    {
      title: "AI Home Planner (Vastu 3D Floor Planner)",
      links: [
        { label: "Live", url: "https://home-planner-murex-phi.vercel.app" },
        { label: "GitHub", url: "https://github.com/Nidhinsanju/Home-planner" },
        { label: "LinkedIn", url: "https://lnkd.in/p/gjRRASkf" },
      ],
      bullets: [
        "Built a 2D and 3D floor-plan editor with **Next.js, React Three Fiber and MongoDB** that checks room layouts against Vastu rules.",
        "Added an AI assistant on the **Gemini API** that turns plain-English requests (for example, “add a bedroom on the east side”) into **JSON actions** that update the plan.",
        "Validated model responses on the backend before applying them, and added **prompt-injection** checks tested with adversarial inputs.",
      ],
    },
    {
      title: "MCP Server – Smart AI Gateway for IDEs",
      links: [{ label: "GitHub", url: "https://github.com/Nidhinsanju/MCP-server.01" }],
      bullets: ["Built a **TypeScript** MCP server that sends only selected prompts to premium LLMs and proposes file edits for approval."],
    },
  ] as ResumeEntry[],
  education: [
    { title: "Master of Computer Applications (MCA)", org: "Dr. G.R. Damodaran College of Science", right: "2023" },
    { title: "B.Sc. Computer Science", org: "Sri Krishna College of Arts and Science", right: "2021" },
  ] as ResumeEntry[],
};
