import { accounts, aiFeeds } from "@/content/site";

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

/** Headlines + links only (never full articles). ?src=fifth reads the 5th tab's feed. */
export async function GET(req: Request) {
  const src = new URL(req.url).searchParams.get("src");
  const fifth = (accounts.fifth as { rss?: string }).rss;
  const feeds = src === "fifth" ? (fifth ? [fifth] : []) : aiFeeds;
  const all = await Promise.all(
    feeds.map(async (url) => {
      try {
        const r = await fetch(url, { headers: { "User-Agent": "os-portfolio" }, next: { revalidate: 60 * 60 } });
        return parse(await r.text(), new URL(url).hostname.replace(/^www\./, ""));
      } catch {
        return [];
      }
    }),
  );
  const items = all.flat().sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)).slice(0, 14);
  return Response.json({ ok: true, items });
}
