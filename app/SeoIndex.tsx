import Link from "next/link";
import { apps } from "@/lib/apps";
import { site } from "@/content/site";

/** Plain-HTML summary + links for search engines and screen readers. */
export function SeoIndex() {
  return (
    <div className="sr-only">
      <h1>{site.name} — {site.role}</h1>
      <p>{site.tagline}</p>
      <ul>
        {apps.map((a) => (
          <li key={a.id}><Link href={a.route}>{a.title}</Link>: {a.description}</li>
        ))}
      </ul>
    </div>
  );
}
