import { aiFeeds } from "@/content/site";

type Item = { title: string; link: string; date: string; source: string };

const decode = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/<[^>]+>/g, "").trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return m ? decode(m[1]) : "";
};

function parse(xml: string, source: string): Item[] {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  return blocks.map((b) => {
    const atomLink = b.match(/<link[^>]*href="([^"]+)"/i)?.[1];
    return {
      title: tag(b, "title"),
      link: tag(b, "link") || atomLink || "",
      date: tag(b, "pubDate") || tag(b, "updated") || tag(b, "published"),
      source,
    };
  }).filter((i) => i.title && i.link.startsWith("http"));
}

/**
 * How fresh the news is. This route itself is never cached (it runs on every
 * request), but each source feed is kept for 30 minutes and then refetched in
 * the background, so headlines update all day without hammering the sources.
 */
const REFRESH_SECONDS = 30 * 60;
export const dynamic = "force-dynamic";

/** Headlines + links only (never full articles). */
export async function GET() {
  const feeds = aiFeeds;
  const all = await Promise.all(
    feeds.map(async (url) => {
      try {
        const r = await fetch(url, { headers: { "User-Agent": "os-portfolio" }, next: { revalidate: REFRESH_SECONDS } });
        // A source outage must not be read as "no news": skip that source.
        if (!r.ok) return [];
        return parse(await r.text(), new URL(url).hostname.replace(/^www\./, ""));
      } catch {
        return [];
      }
    }),
  );
  const items = all.flat().sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)).slice(0, 14);
  const latest = items.find((i) => Date.parse(i.date))?.date ?? null;
  return Response.json({ ok: true, items, latest, refreshMinutes: REFRESH_SECONDS / 60 });
}
