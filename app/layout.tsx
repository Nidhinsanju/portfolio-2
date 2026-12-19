import type { Metadata, Viewport } from "next";
import {
  Inter, JetBrains_Mono, UnifrakturMaguntia, Oswald, Special_Elite, Newsreader,
  IBM_Plex_Mono, Inter_Tight, Space_Grotesk, Fraunces,
} from "next/font/google";
import { accounts, site } from "@/content/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
// Only apps use the mono font (Terminal, Studio…), so it loads when they open.
const mono = JetBrains_Mono({ subsets: ["latin"], preload: false, variable: "--f-mono" });
// App-specific fonts: not preloaded, fetched only when an app uses them.
const fraktur = UnifrakturMaguntia({ subsets: ["latin"], preload: false, weight: "400", variable: "--f-fraktur" });
const oswald = Oswald({ subsets: ["latin"], preload: false, variable: "--f-oswald" });
const elite = Special_Elite({ subsets: ["latin"], preload: false, weight: "400", variable: "--f-elite" });
const news = Newsreader({ subsets: ["latin"], preload: false, variable: "--f-news", style: ["normal", "italic"] });
const plex = IBM_Plex_Mono({ subsets: ["latin"], preload: false, weight: ["400", "500", "600"], variable: "--f-plex" });
const tight = Inter_Tight({ subsets: ["latin"], preload: false, variable: "--f-tight" });
const grotesk = Space_Grotesk({ subsets: ["latin"], preload: false, variable: "--f-grotesk" });
const serif = Fraunces({ subsets: ["latin"], preload: false, variable: "--f-serif", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s · ${site.name}` },
  description: `${site.name}, ${site.role}. ${site.tagline} Explore my work as a tiny operating system.`,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, url: site.url },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#20163f", width: "device-width", initialScale: 1, viewportFit: "cover" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: [accounts.linkedin, accounts.githubUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [sans, mono, fraktur, oswald, elite, news, plex, tight, grotesk, serif].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
      </body>
    </html>
  );
}
