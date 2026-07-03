import type { Metadata } from "next";
import Script from "next/script";
import { Nunito } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Taboola pixel ID
const TABOOLA_ID = 2062302;

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const siteName = "Signals 2 Trade";
const siteUrl = "https://signal-bank2-trade.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Signals 2 Trade | Trading Education & Economic Analysis Community",
    template: "%s | Signals 2 Trade",
  },

  description:
    "Signal2Trade (S2T) is an educational platform providing economic analysis, technical analysis, and chart analysis resources. Join our free educational community on Telegram.",

  keywords: [
    "trading education",
    "economic analysis",
    "chart analysis",
    "technical analysis",
    "price action education",
    "educational community",
    "signals 2 trade",
    "s2t community",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Signals 2 Trade | Trading Education & Economic Analysis Community",
    description:
      "Access free trading education, economic analysis, and technical analysis resources. Join the Signal2Trade educational community today.",
    siteName,
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Signals 2 Trade",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Signals 2 Trade | Trading Education Community",
    description:
      "Join our free educational community and access professional economic analysis and chart breakdowns.",
    images: [`${siteUrl}/twitter-image`],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-sans antialiased`}>
        {/* ✅ Structured Data (JSON-LD) */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Signals 2 Trade",
              url: siteUrl,
              logo: `${siteUrl}/logo.png`,
              sameAs: [
                "https://t.me/+qTBeOiPtYEkyOTBi"
              ],
            }),
          }}
        />

        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Signals 2 Trade",
              url: siteUrl,
              potentialAction: {
                "@type": "SearchAction",
                target: `${siteUrl}/?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* Taboola Pixel */}
        <Script
          id="taboola-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window._tfa = window._tfa || [];
              window._tfa.push({notify: 'event', name: 'page_view', id: ${TABOOLA_ID}});
              !function (t, f, a, x) {
                if (!document.getElementById(x)) {
                  t.async = 1; t.src = a; t.id = x;
                  f.parentNode.insertBefore(t, f);
                }
              }(document.createElement('script'),
              document.getElementsByTagName('script')[0],
              '//cdn.taboola.com/libtrc/unip/${TABOOLA_ID}/tfa.js',
              'tb_tfa_script');
            `,
          }}
        />

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
