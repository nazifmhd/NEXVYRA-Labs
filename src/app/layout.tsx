import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { siteConfig, socialLinks } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollSignal } from "@/components/motion/ScrollSignal";
import { ReticleCursor } from "@/components/motion/ReticleCursor";
import { BootIntro } from "@/components/layout/BootIntro";
import { Assistant } from "@/components/assistant/Assistant";
import { routeTitles } from "@/lib/assistant/routes";
import { ogImagePath } from "@/lib/og/registry";
import "./globals.css";

const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();

// Self-hosted variable fonts (no build-time network dependency, no third-party font requests).
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const space = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space",
  weight: "300 700",
  display: "swap",
});
const mono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jb",
  weight: "100 800",
  display: "swap",
  preload: false,
});

const { brand } = siteConfig;

const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var c=navigator.connection;var slow=c&&(c.saveData||/2g|3g/.test(c.effectiveType||''));if(!sessionStorage.getItem('nx-boot')&&!slow&&matchMedia('(min-width: 768px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('boot');sessionStorage.setItem('nx-boot','1');setTimeout(function(){d.classList.remove('boot')},2100)}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: `${brand.displayName} — AI Engineering & Software Development Company`, template: `%s | ${brand.displayName}` },
  description: brand.description,
  applicationName: brand.displayName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: brand.displayName,
    title: `${brand.displayName} — ${brand.tagline}`,
    description: brand.description,
    url: siteConfig.siteUrl,
    locale: "en",
    images: [{ url: ogImagePath("/"), width: 1200, height: 630, alt: `${brand.displayName} — ${brand.tagline}` }],
  },
  twitter: { card: "summary_large_image", images: [ogImagePath("/")] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables motion only when JS runs; plays the boot intro once per session (never for reduced motion). */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-navy px-5 py-3 text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <BootIntro />
        <ScrollSignal />
        <ReticleCursor />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        {/* Shown only when the server has an API key; the key itself never reaches the browser. */}
        {process.env.ANTHROPIC_API_KEY ? <Assistant titles={routeTitles()} /> : null}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${siteConfig.siteUrl}/#organization`,
                name: brand.legalName ?? brand.displayName,
                // Other names people search for the company by.
                alternateName: [brand.wordmark, "Nexvyra Labs", "nexvyralabs"],
                url: siteConfig.siteUrl,
                logo: `${siteConfig.siteUrl}${brand.logoMark}`,
                slogan: brand.tagline,
                description: brand.description,
                // Official profiles: lets Google connect them to this site in results.
                ...(socialLinks().length > 0 && { sameAs: socialLinks().map((s) => s.href) }),
              },
              {
                "@type": "WebSite",
                "@id": `${siteConfig.siteUrl}/#website`,
                url: siteConfig.siteUrl,
                name: brand.displayName,
                alternateName: [brand.wordmark, "nexvyralabs.com"],
                publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
                inLanguage: "en",
              },
            ],
          }}
        />
        {/* Cookieless analytics (Umami Cloud). Only loads when the website ID is
            set, and only counts visits on the live domain — not previews or localhost. */}
        {UMAMI_ID ? (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={UMAMI_ID}
            data-domains={new URL(siteConfig.siteUrl).hostname}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
