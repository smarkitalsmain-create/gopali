import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/content/site";
import { ctaNav, moreNav, primaryNav } from "@/content/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/animations/RevealObserver";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: site.seo.titleTemplate },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: site.name,
    locale: site.seo.locale,
    title: site.seo.title,
    description: site.seo.description,
    url: "/",
    firstName: site.firstName,
    lastName: site.lastName,
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: site.brandColours.paper,
  width: "device-width",
  initialScale: 1,
};

/** Enables reveal animations only when JS runs and motion is welcome. */
const motionScript = `try{if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <Script id="motion-pref" strategy="beforeInteractive">
          {motionScript}
        </Script>
      </head>
      <body id="top" className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          data-skip-link
          className="fixed top-3 left-3 z-[100] -translate-y-24 bg-ink px-4 py-3 text-sm font-semibold text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header
          primary={primaryNav}
          more={moreNav}
          cta={ctaNav}
          name={site.name}
          email={site.contact.email}
          linkedin={site.contact.linkedin}
          location={site.location.display}
        />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
