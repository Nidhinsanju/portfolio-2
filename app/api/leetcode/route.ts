import { accounts, leetcodeFallback } from "@/content/site";

/**
 * LeetCode has no official public API; this uses the GraphQL endpoint its own site uses.
 * It can change without notice, so we always fall back to the numbers saved in content/site.ts.
 */
export async function GET() {
  const query = `query($u:String!){matchedUser(username:$u){username profile{ranking reputation} submitStatsGlobal{acSubmissionNum{difficulty count}}} userContestRanking(username:$u){rating attendedContestsCount}}`;
  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com", "User-Agent": "os-portfolio" },
      body: JSON.stringify({ query, variables: { u: accounts.leetcode } }),
      next: { revalidate: 6 * 60 * 60 },
    });
    const j = await r.json();
    const m = j?.data?.matchedUser;
    if (!m) throw new Error("user not found");
    const by = Object.fromEntries(m.submitStatsGlobal.acSubmissionNum.map((x: any) => [x.difficulty, x.count]));
    return Response.json({
      ok: true, live: true,
      solved: by.All ?? 0, easy: by.Easy ?? 0, medium: by.Medium ?? 0, hard: by.Hard ?? 0,
      ranking: m.profile?.ranking ?? 0,
      contest: j?.data?.userContestRanking ? { rating: Math.round(j.data.userContestRanking.rating), attended: j.data.userContestRanking.attendedContestsCount } : null,
    });
  } catch {
    return Response.json({ ok: true, live: false, ...leetcodeFallback, contest: null });
  }
}
