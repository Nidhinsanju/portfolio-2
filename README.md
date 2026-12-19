# OS Portfolio

A portfolio that is a tiny operating system: a macOS-style desktop on computers,
an iPhone-style home screen on phones. Every section is an app.

| App | What it is |
|---|---|
| Projects (Finder) | All projects; open any as its own themed app |
| Voyager (browser) | 5 tabs: GitHub (live), LinkedIn, LeetCode (live), AI reading list (live RSS), your blog |
| The Gazette | Noir newspaper: your wins and writing as case files |
| Uncharted | Fog-of-war map of your career journey |
| Notes · Terminal · Mail · Résumé | About, easter eggs, contact, recruiter quick view |

## 1. Make it yours (10 minutes)

Everything personal is in **`content/site.ts`**. Replace every `[bracketed]` value:

- `site`: name, role, email, **your real domain** (`url`; used by the sitemap, robots.txt and link previews)
- `accounts`: GitHub and LeetCode usernames (live data), LinkedIn URL, and the 5th browser tab
- `linkedin`: headline, about, experience, education, skills
- `projects`: one entry per project; `theme.style` is `brutal`, `soft`, `terminal` or `editorial`
- `gazette`: your stories; `journey`: your career stops for the map

Put your résumé at `public/resume.pdf`.

Optional: add a `GITHUB_TOKEN` (a token with no scopes) as an environment variable
to show your GitHub contribution graph.

## 2. Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## 3. Put it online (free)

1. Push this folder to a GitHub repository.
2. Import it at vercel.com → New Project (no settings needed).
3. Add your domain in Vercel, and make sure `site.url` matches it.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.

## SEO already included

- A real URL for every app and project (`/apps/gazette`, `/projects/project-alpha`), pre-rendered as HTML
- `sitemap.xml` and `robots.txt`, generated from your content
- Per-page titles and descriptions, plus a generated link-preview image
- Structured `Person` data linking your LinkedIn, GitHub and LeetCode profiles
