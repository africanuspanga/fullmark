import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site, openingHoursSpecification } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fullmark Solutions | Branding, Advertising and Printing in Tanzania",
    template: "%s | Fullmark Solutions",
  },
  description: site.description,
  keywords: [
    "branding company in Tanzania",
    "branding company in Dar es Salaam",
    "advertising company in Tanzania",
    "printing company in Dar es Salaam",
    "digital printing Tanzania",
    "large-format printing Tanzania",
    "vehicle branding Tanzania",
    "office branding Dar es Salaam",
    "billboard advertising Tanzania",
    "signage company Tanzania",
    "branded merchandise Tanzania",
    "event branding Tanzania",
    "graphic-design company Dar es Salaam",
    "corporate gifts Tanzania",
  ],
  openGraph: {
    type: "website",
    locale: "en_TZ",
    url: site.url,
    siteName: site.name,
    title: "Fullmark Solutions | Branding, Advertising and Printing in Tanzania",
    description: site.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fullmark Solutions — Think Big, Brand Bigger",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fullmark Solutions | Branding, Advertising and Printing in Tanzania",
    description: site.description,
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  // Icons come from the app/icon.png and app/apple-icon.png file conventions.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/logo.png`,
        width: 2253,
        height: 936,
      },
      email: site.email,
      telephone: site.phoneDisplay,
      slogan: site.tagline,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "73 Msikitini St, Mikocheni B, Kinondoni",
        addressLocality: "Dar es Salaam",
        addressCountry: "TZ",
      },
      areaServed: { "@type": "Country", name: "Tanzania" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.phoneDisplay,
        email: site.email,
        areaServed: "TZ",
        availableLanguage: ["en", "sw"],
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#localbusiness`,
      name: site.name,
      image: `${site.url}/logo.png`,
      url: site.url,
      email: site.email,
      telephone: site.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: "73 Msikitini St, Mikocheni B, Kinondoni",
        addressLocality: "Dar es Salaam",
        addressCountry: "TZ",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -6.7509888,
        longitude: 39.2404645,
      },
      hasMap: site.mapsShareUrl,
      openingHoursSpecification,
      areaServed: { "@type": "Country", name: "Tanzania" },
      description: site.description,
      priceRange: "$$",
      parentOrganization: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-TZ",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-sans">
        {/* Scroll reveals start hidden and are revealed by JS. Without it, show everything. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
