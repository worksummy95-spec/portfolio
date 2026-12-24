import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/martian-mono/wdth.css";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import MotionRoot from "@/components/providers/MotionRoot";
import Chrome from "@/components/chrome/Chrome";
import Intro from "@/components/chrome/Intro";
import { meta, site } from "@/lib/content";

const ogImage = { url: "/og/og-home.png", width: 1200, height: 630, alt: site.title };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Sumanth Manjunath" },
  description: site.description,
  applicationName: meta.name,
  keywords: ["Brand Marketing", "Corporate Communications", "Brand Strategy", "Public Relations", "Online Reputation Management", "Digital Strategy", "Digital Platforms", "Website Governance", "SEO", "Business Process Improvement", "Marketing Operations", "Governance", "AI-assisted systems", "Sumanth Manjunath", "Bengaluru"],
  authors: [{ name: meta.name, url: site.url }],
  creator: meta.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", siteName: meta.name, url: "/",
    title: site.title, description: site.description, images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [ogImage.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0e1d" },
  ],
};

/* Set the theme before first paint: stored choice first, then the system preference. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t;if(sessionStorage.getItem("intro"))document.documentElement.dataset.intro="done"}catch(e){document.documentElement.dataset.theme="light"}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-14 focus:z-[110] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-onaccent">
          Skip to content
        </a>
        <noscript><style>{`.intro{display:none!important}.scatter,.frag{transform:none!important}.frag{opacity:1!important}.scatter-fade{opacity:1!important}`}</style></noscript>
        <MotionRoot>
          <Intro />
          <SmoothScroll>
            <Chrome />
            <main id="main" tabIndex={-1} className="pb-[var(--bar)] pt-[var(--bar)] outline-none">{children}</main>
          </SmoothScroll>
        </MotionRoot>
      </body>
    </html>
  );
}
