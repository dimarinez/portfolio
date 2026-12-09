import type { Metadata } from "next";
import "./globals.css";
import "./fonts.css";
import "./transitions.css";
import { pageTransitionScript } from "./page-transition-script";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.dillonmarinez.com"),
  title: {
    default: "Dillon Marinez — The work. And the workings.",
    template: "%s — Dillon Marinez",
  },
  description:
    "I build the interfaces people use and the systems that make them work. Selected work in commerce, integrations, and design systems by senior full-stack engineer Dillon Marinez.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Dillon Marinez",
    title: "Dillon Marinez — The work. And the workings.",
    description:
      "Senior full-stack engineer. Interfaces, integrations, and the decisions behind them.",
    images: [
      {
        url: "/brand/social.png",
        width: 1200,
        height: 630,
        alt: "Dillon Marinez. The work. And the workings.",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/brand/social.png"] },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dillon Marinez",
  url: "https://www.dillonmarinez.com",
  jobTitle: "Senior Full Stack Engineer",
  sameAs: [
    "https://github.com/dimarinez/",
    "https://www.linkedin.com/in/dillon-marinez-9810b6114/",
  ],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: pageTransitionScript }} />
        <link
          rel="preload"
          href="/fonts/PPNeueMontreal-Book.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/PPNeueMontreal-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <SiteHeader />
        <div className="transition-registration" aria-hidden="true" />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
