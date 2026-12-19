import { accounts } from "@/content/site";

const DAY = 60 * 60;

/** Public GitHub data. Set GITHUB_TOKEN (read-only, no scopes) to also get the contribution calendar. */
export async function GET() {
  const u = accounts.github;
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = { Accept: "application/vnd.github+json", "User-Agent": "os-portfolio" };
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const [userRes, repoRes] = await Promise.all([
      fetch(`https://api.github.com/users/${u}`, { headers, next: { revalidate: DAY } }),
      fetch(`https://api.github.com/users/${u}/repos?sort=updated&per_page=100`, { headers, next: { revalidate: DAY } }),
    ]);
    if (!userRes.ok) throw new Error(`GitHub ${userRes.status}`);
    const user = await userRes.json();
    const repos = repoRes.ok ? await repoRes.json() : [];
    const own = (repos as any[]).filter((r) => !r.fork);
    const top = [...own].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6).map((r) => ({
      name: r.name, description: r.description, stars: r.stargazers_count, forks: r.forks_count, language: r.language, url: r.html_url,
    }));
    const langs: Record<string, number> = {};
    own.forEach((r) => { if (r.language) langs[r.language] = (langs[r.language] ?? 0) + 1; });
    const languages = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 6);

    let calendar: { weeks: number[][]; total: number } | null = null;
    if (token) {
      const q = `query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount}}}}}}`;
      const g = await fetch("https://api.github.com/graphql", {
        method: "POST", headers, body: JSON.stringify({ query: q, variables: { u } }), next: { revalidate: DAY },
      });
      if (g.ok) {
        const c = (await g.json())?.data?.user?.contributionsCollection?.contributionCalendar;
        if (c) calendar = { total: c.totalContributions, weeks: c.weeks.map((w: any) => w.contributionDays.map((d: any) => d.contributionCount)) };
      }
    }
    return Response.json({
      ok: true,
      user: { login: user.login, name: user.name, bio: user.bio, avatar: user.avatar_url, followers: user.followers, following: user.following, publicRepos: user.public_repos, url: user.html_url },
      top, languages, calendar,
    });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 200 });
  }
}
