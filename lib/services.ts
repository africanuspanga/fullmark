import type { LucideIcon } from "lucide-react";
import {
  Fingerprint,
  PenTool,
  Store,
  Megaphone,
  Printer,
  Proportions,
  Tent,
  Shirt,
  NotebookPen,
  FileStack,
} from "lucide-react";

export type ServiceSection = {
  heading: string;
  items: string[];
};

export type Service = {
  slug: string;
  title: string;
  heroTitle: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  image: string | null;
  imageAlt: string;
  offerings: string[];
  extraSections?: ServiceSection[];
  note?: string;
  cta: string;
};

export const services: Service[] = [
  {
    slug: "branding",
    title: "Branding",
    heroTitle: "Build a Brand People Recognize and Remember",
    short:
      "Build a consistent and memorable brand across your business, premises, vehicles and customer touchpoints.",
    intro:
      "A strong brand requires more than a logo. Fullmark Solutions creates consistent visual identities and applies them across physical spaces, vehicles, communication materials and customer touchpoints.",
    icon: Fingerprint,
    image: "/images/branding.jpg",
    imageAlt: "Brand identity concept with the word brand under a magnifying glass",
    offerings: [
      "Corporate identity development",
      "Logo design",
      "Brand strategy",
      "Vehicle branding",
      "Office branding",
      "Shop branding",
      "Fleet branding",
    ],
    extraSections: [
      {
        heading: "Corporate identity deliverables",
        items: [
          "Logo",
          "Colour palette",
          "Typography",
          "Brand guidelines",
          "Business cards",
          "Letterheads",
          "Envelopes",
          "Presentation templates",
          "Corporate profiles",
        ],
      },
      {
        heading: "Vehicle branding coverage",
        items: ["Cars", "Vans", "Trucks", "Buses", "Motorcycles", "Delivery vehicles"],
      },
    ],
    cta: "Start Your Branding Project",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    heroTitle: "Creative Design That Communicates Clearly",
    short:
      "Creative visual communication developed for print, advertising, packaging and corporate use.",
    intro:
      "Our graphic-design services turn business ideas into professional visual materials suitable for print, advertising, packaging, events and corporate communication.",
    icon: PenTool,
    image: "/images/graphic-design.jpg",
    imageAlt: "Set of banner, flyer, brochure and business card design templates",
    offerings: [
      "Logo design",
      "Posters",
      "Flyers",
      "Certificates",
      "Company profiles",
      "Letterheads",
      "Product labels",
      "Brochures",
      "Business cards",
      "Calendars",
      "Packaging artwork",
      "Invitation cards",
      "Reports",
      "Booklets",
      "Social campaign artwork",
    ],
    cta: "Request Graphic Design",
  },
  {
    slug: "indoor-advertising",
    title: "Indoor Advertising",
    heroTitle: "Transform Your Space Into a Brand Experience",
    short: "Transform indoor spaces into powerful branded environments.",
    intro:
      "Fullmark Solutions designs, produces and installs indoor branding that improves navigation, reinforces corporate identity and creates memorable customer environments.",
    icon: Store,
    image: "/images/rollup-banners.jpg",
    imageAlt: "Branded roll-up banner displays for indoor advertising",
    offerings: [
      "Reception branding",
      "Wall graphics",
      "Window graphics",
      "Floor graphics",
      "Directional signage",
      "Exhibition displays",
      "Retail branding",
      "Office graphics",
      "Glass frosting",
      "Indoor promotional displays",
      "Backlit displays",
      "Product-display graphics",
    ],
    cta: "Brand Your Space",
  },
  {
    slug: "outdoor-advertising",
    title: "Outdoor Advertising",
    heroTitle: "Make Your Brand Visible at Scale",
    short:
      "Increase brand visibility through large-scale and strategically placed advertising.",
    intro:
      "Our outdoor advertising solutions help businesses reach large audiences and maintain strong visibility in public spaces.",
    icon: Megaphone,
    image: "/images/billboard.jpg",
    imageAlt: "Large billboard structure against a blue sky",
    offerings: [
      "Billboards",
      "LED digital billboards",
      "Pole advertising",
      "Building wraps",
      "Wall murals",
      "Road signage",
      "Construction-site branding",
      "Outdoor banners",
      "Dealer boards",
      "Directional signs",
      "Illuminated signs",
      "Building signage",
    ],
    cta: "Plan an Outdoor Campaign",
  },
  {
    slug: "digital-printing",
    title: "Digital & Commercial Printing",
    heroTitle: "Professional Printing for Every Business Requirement",
    short:
      "Professional print production for everyday business communication and large campaigns.",
    intro:
      "From daily office materials to high-volume marketing campaigns, Fullmark Solutions delivers professional print production with careful attention to colour, material and finishing.",
    icon: Printer,
    image: "/images/magazines.jpg",
    imageAlt: "Freshly printed magazines rolled on a turquoise background",
    offerings: [
      "Posters",
      "Books",
      "Photographs",
      "Reports",
      "Flyers",
      "Calendars",
      "Magazines",
      "Envelopes",
      "Letterheads",
      "Invoice books",
      "ID cards",
      "Business cards",
      "Booklets",
      "Company profiles",
      "Invitation cards",
      "Certificates",
      "Brochures",
      "Folders",
      "Catalogues",
      "Labels",
      "Packaging",
      "Commercial forms",
    ],
    extraSections: [
      {
        heading: "Printing & finishing options",
        items: [
          "CMYK colour printing",
          "Grayscale printing",
          "Single-sided printing",
          "Double-sided printing",
          "Gloss or matte lamination",
          "Selective UV varnish",
          "Punch cutting",
          "Perforation",
          "Folding",
          "Perfect binding",
          "Spiral binding",
          "Saddle stitching",
          "Cutting",
        ],
      },
      {
        heading: "Common print sizes",
        items: ["A0", "A1", "A2", "A3", "A4", "A5", "A6", "B1", "B2", "B3", "B5", "DL", "Customized sizes"],
      },
    ],
    cta: "Request a Printing Quote",
  },
  {
    slug: "large-format-printing",
    title: "Large-Format Printing",
    heroTitle: "Bigger Prints. Stronger Visibility.",
    short: "High-impact printing for indoor and outdoor advertising applications.",
    intro:
      "Fullmark Solutions produces large-format graphics for advertising, exhibitions, construction, retail and corporate environments.",
    icon: Proportions,
    image: "/images/large-format-printer.jpg",
    imageAlt: "Large-format printer producing full-colour vinyl graphics",
    offerings: [
      "Large-format posters",
      "Indoor and outdoor banners",
      "Roll-up banners",
      "Vinyl printing",
      "Wall graphics",
      "Window graphics",
      "Floor graphics",
      "Backlit displays",
      "Exhibition graphics",
      "Billboard graphics",
      "Construction-site graphics",
      "Map printing",
      "Architectural and engineering drawings",
      "Custom-size prints",
    ],
    note: "Map printing is available in A0, A1, A2, A3 and A4 sizes, as well as customized dimensions.",
    cta: "Order Large-Format Printing",
  },
  {
    slug: "events-activations",
    title: "Events & Activations",
    heroTitle: "Branded Experiences That Bring People Together",
    short:
      "Complete visual branding and production support for corporate events and promotional campaigns.",
    intro:
      "We help organizations create professional and visually consistent event environments, from initial creative design through fabrication and on-site setup.",
    icon: Tent,
    image: "/images/exhibition-booth.jpg",
    imageAlt: "Branded exhibition tent, feather flags and event furniture",
    offerings: [
      "Corporate events",
      "Product launches",
      "Conferences",
      "Roadshows",
      "Trade exhibitions",
      "Stage production",
      "Backdrop production",
      "Event branding",
      "Exhibition-booth fabrication",
      "Registration-desk branding",
      "Directional signs",
      "Sponsor branding",
      "Promotional displays",
      "Event banners",
      "Branded giveaways",
    ],
    cta: "Plan Your Event Branding",
  },
  {
    slug: "branded-merchandise",
    title: "Branded Merchandise",
    heroTitle: "Keep Your Brand in People's Hands",
    short:
      "Customized products that keep your brand visible beyond traditional advertising.",
    intro:
      "Customized promotional products give businesses a practical way to reward customers, support campaigns and maintain everyday brand visibility.",
    icon: Shirt,
    image: "/images/mugs.jpg",
    imageAlt: "White and black mugs ready for custom brand printing",
    offerings: [
      "T-shirts",
      "Polo shirts",
      "Caps",
      "Pens",
      "Diaries",
      "Mugs",
      "Water bottles",
      "Gift bags",
      "Corporate gifts",
      "Promotional giveaways",
      "Customized apparel",
      "Umbrellas",
      "Key holders",
      "Notebooks",
      "Lanyards",
      "USB drives",
      "Tote bags",
    ],
    note: "Additional merchandise items are available upon request.",
    cta: "Request Branded Merchandise",
  },
  {
    slug: "stationery",
    title: "Stationery",
    heroTitle: "Everyday Stationery for Offices, Schools and Organizations",
    short: "A complete range of office, school and general stationery products.",
    intro:
      "Fullmark Solutions supplies stationery products for businesses, institutions, schools and individual customers.",
    icon: NotebookPen,
    image: "/images/office-supplies.jpg",
    imageAlt: "Assorted office stationery supplies on a wooden desk",
    offerings: [
      "Pens and pencils",
      "Notebooks",
      "Files and folders",
      "Paper products",
      "Staplers and punches",
      "Markers and highlighters",
      "Adhesives",
      "Desk accessories",
      "Office organization materials",
      "School supplies",
    ],
    note: "Product availability may vary. Contact us to confirm current stock for specific items.",
    cta: "Ask About Stationery",
  },
  {
    slug: "secretarial-services",
    title: "Secretarial Services",
    heroTitle: "Fast and Reliable Document Services",
    short:
      "Convenient document preparation and finishing services for individuals and organizations.",
    intro:
      "Fullmark Solutions provides convenient document preparation and finishing services for businesses, students, organizations and individuals.",
    icon: FileStack,
    image: "/images/notebooks.jpg",
    imageAlt: "Notebooks and documents prepared for finishing services",
    offerings: ["Photocopying", "Printing", "Binding", "Scanning", "Typing", "Lamination"],
    cta: "Request Document Services",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
