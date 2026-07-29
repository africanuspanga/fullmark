import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { PortfolioGallery, type PortfolioItem } from "@/components/portfolio-gallery";

export const metadata: Metadata = {
  title: "Portfolio | Our Work in the Real World",
  description:
    "Explore Fullmark Solutions capabilities across branding, advertising, printing, events, signage and promotional production in Tanzania.",
  alternates: { canonical: "/portfolio/" },
};

const items: PortfolioItem[] = [
  {
    title: "Custom T-Shirt Printing",
    category: "Branded Merchandise",
    description: "Custom apparel designed and printed for campaigns, teams and corporate use.",
    image: "/images/tshirt-mockup.jpg",
    alt: "Custom branded t-shirt design mockup, front and back",
  },
  {
    title: "Sports Jersey Production",
    category: "Branded Merchandise",
    description: "Full-colour jersey design and production for teams and sponsors.",
    image: "/images/jersey-mockup.jpg",
    alt: "Sports jersey design with geometric sublimation pattern",
  },
  {
    title: "Branded Mug Printing",
    category: "Branded Merchandise",
    description: "Customized mugs and drinkware that keep brands on every desk.",
    image: "/images/mugs.jpg",
    alt: "White and black mugs prepared for custom brand printing",
  },
  {
    title: "Garment Screen Printing",
    category: "Branded Merchandise",
    description: "Professional multi-colour screen printing for apparel at volume.",
    image: "/images/screen-printing.jpg",
    alt: "Screen printing carousel machine printing garments in multiple colours",
  },
  {
    title: "Billboard Advertising",
    category: "Outdoor Advertising",
    description: "Large-scale billboard production for high-visibility campaigns.",
    image: "/images/billboard.jpg",
    alt: "Billboard structure against a blue sky, ready for campaign artwork",
  },
  {
    title: "Roll-Up Banner Production",
    category: "Events & Displays",
    description: "Portable roll-up banners for events, exhibitions and retail spaces.",
    image: "/images/rollup-banners.jpg",
    alt: "Three branded roll-up banner stands in different colour themes",
  },
  {
    title: "Magazine & Catalogue Printing",
    category: "Printing",
    description: "Commercial printing of magazines, catalogues and company profiles.",
    image: "/images/magazines.jpg",
    alt: "Freshly printed magazines rolled on a turquoise background",
  },
  {
    title: "Large-Format Vinyl Printing",
    category: "Printing",
    description: "High-impact large-format printing for banners, signage and wall graphics.",
    image: "/images/large-format-printer.jpg",
    alt: "Large-format printer producing full-colour vinyl graphics",
  },
  {
    title: "Corporate Identity Collateral",
    category: "Corporate Identity",
    description: "Business cards, letterheads, flyers, brochures and full identity sets.",
    image: "/images/graphic-design.jpg",
    alt: "Coordinated set of banner, flyer, brochure and business card designs",
  },
  {
    title: "Brand Strategy & Identity",
    category: "Corporate Identity",
    description: "Brand positioning, identity systems and consistent visual language.",
    image: "/images/branding.jpg",
    alt: "Brand identity concept with the word brand under a magnifying glass",
  },
  {
    title: "Office & School Stationery",
    category: "Stationery",
    description: "Everyday stationery supply for offices, schools and organizations.",
    image: "/images/office-supplies.jpg",
    alt: "Assorted office stationery supplies on a wooden desk",
  },
  {
    title: "Vehicle & Fleet Branding",
    category: "Vehicle Branding",
    description: "Full vehicle wraps and durable graphics for cars, vans, trucks and fleets.",
    image: "/images/bus-branding.jpg",
    alt: "Full-colour product branding wrapped across a delivery van, side and rear views",
  },
  {
    title: "Office & Shop Branding",
    category: "Signage & Spaces",
    description: "Storefront signage, window graphics and complete branded retail environments.",
    image: "/images/office-shop-branding.jpg",
    alt: "Fully branded Fullmark Solutions storefront with signage and window graphics",
  },
  {
    title: "Exhibition Booth Fabrication",
    category: "Events & Displays",
    description: "Branded tents, feather flags, table covers and complete event setups.",
    image: "/images/exhibition-booth.jpg",
    alt: "Branded exhibition tent with feather flags, table cover and event chairs",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Work in the Real World"
        lead="Explore selected work delivered across branding, advertising, printing, events, signage and promotional production."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <PortfolioGallery items={items} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Want Results Like These?"
        body="Tell us about your project and our team will help you plan, design, produce and install branding that gets noticed."
      />
    </>
  );
}
