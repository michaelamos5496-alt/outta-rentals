import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

import { KitProvider } from "@/components/kit/kit-provider";
import { LiveCatalogue } from "@/components/catalogue/live-catalogue";
import { loadLiveCatalogue } from "@/lib/catalogue/live-server";
import { LivePackages } from "@/components/packages/live-packages";
import { loadLivePackages } from "@/lib/packages/live-server";
import { SiteChrome } from "@/components/layout/site-chrome";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import { siteConfig } from "@/config/site";

// One typeface sitewide — body copy, UI, mono-style figures and headings
// all render in Montserrat (at different weights), instead of the
// previous three-family split (Geist Sans/Mono + Space Grotesk).
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "camera rental Accra",
    "camera hire Ghana",
    "film equipment rental Accra",
    "cine lens rental Accra",
    "lighting rental Accra",
    "video equipment rental Ghana",
  ],
  alternates: { canonical: "/" },
  icons: {
    // /favicon.ico is picked up automatically from src/app/favicon.ico.
    icon: [{ url: "/brand/outta-favicon.png", type: "image/png", sizes: "512x512" }],
    apple: "/brand/outta-apple-touch.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Store"],
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/brand/outta-logo.png`,
  logo: `${SITE_URL}/brand/outta-logo.png`,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "53 Mantse Boi Street",
    addressLocality: "Accra",
    addressCountry: "GH",
  },
  hasMap: siteConfig.mapsUrl,
  areaServed: { "@type": "City", name: "Accra" },
  makesOffer: [
    "Camera rental",
    "Cine lens rental",
    "Lighting rental",
    "Grip rental",
    "Audio equipment rental",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  sameAs: [siteConfig.instagramUrl],
};

// Every page carries the live prices/names/photos, so admin saves refresh the
// whole site on demand (revalidatePath("/", "layout") in lib/admin/actions).
// This daily re-read is only a safety net — a short timer here re-renders
// every page on the site over and over and burns Vercel's ISR write quota.
export const revalidate = 86400;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const liveCatalogue = await loadLiveCatalogue();
  const livePackages = await loadLivePackages();
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LiveCatalogue items={liveCatalogue} />
        <LivePackages rows={livePackages} />
        <KitProvider>
          <SiteChrome>{children}</SiteChrome>
        </KitProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
