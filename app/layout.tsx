import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/lib/site";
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
    images: [{ url: "/logo.png", width: 2253, height: 936, alt: "Fullmark Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fullmark Solutions | Branding, Advertising and Printing in Tanzania",
    description: site.description,
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "/",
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
      logo: `${site.url}/logo.png`,
      email: site.email,
      slogan: site.tagline,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dar es Salaam",
        addressCountry: "TZ",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#localbusiness`,
      name: site.name,
      image: `${site.url}/logo.png`,
      url: site.url,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mikocheni B, Kinondoni",
        addressLocality: "Dar es Salaam",
        addressCountry: "TZ",
      },
      description: site.description,
      priceRange: "$$",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-sans">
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
