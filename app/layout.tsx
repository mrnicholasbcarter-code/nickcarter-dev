import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Instrument_Serif, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { ThemePicker } from "@/components/theme-picker";
import { site } from "@/content/site";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

// Runs before first paint so a saved theme never flashes the default.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Senior Software Engineer · Full Stack, Data & AI`, template: `%s · ${site.name}` },
  description: site.summary,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} · Senior Software Engineer · Full Stack, Data & AI`,
    description: site.summary,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} · Senior Software Engineer · Full Stack, Data & AI` }],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"], title: `${site.name} · Senior Software Engineer · Full Stack, Data & AI`, description: site.summary },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { colorScheme: "dark light", themeColor: "#0d0d0e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={`${instrument.variable} ${newsreader.variable} ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="site-shell">
          <header className="site-header">
            <Link href="/" className="brand" aria-label={`${site.name}, home`}>
              <span className="brand-mark" aria-hidden="true">{site.shortName}</span>
              <span><strong>{site.name}</strong><small>Full stack · Data &amp; AI · 22 years</small></span>
            </Link>
            <nav aria-label="Primary navigation">
              <Link href="/#services">Services</Link>
              <Link href="/#work">Work</Link>
              <Link href="/#approach">Approach</Link>
              <Link href="/docs">Docs</Link>
              <Link href="/resume">Resume</Link>
              <a href={site.links.github} target="_blank" rel="noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
            </nav>
            <ThemePicker />
          </header>
          <main id="main-content">{children}</main>
          <footer className="site-footer">
            <div><strong>{site.name}</strong><p>{site.location} · {site.availability}</p></div>
            <div className="footer-links">
              <a href={site.links.upwork}>Upwork</a>
              <a href={site.links.github}>GitHub</a>
              <a href={site.links.linkedin}>LinkedIn</a>
              <Link href="/docs">Docs</Link>
              <Link href="/resume">Resume</Link>
            </div>
            <p className="footer-colophon">Nicholas Carter · Software engineer. <span className="mono">© {new Date().getFullYear()} · NC</span></p>
          </footer>
        </div>
      </body>
    </html>
  );
}
