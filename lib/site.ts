export const site = {
  name: "Fullmark Solutions",
  tagline: "Think Big, Brand Bigger",
  secondaryTagline: "Making Brands Impossible to Ignore.",
  description:
    "Fullmark Solutions provides branding, graphic design, digital printing, large-format printing, indoor and outdoor advertising, event branding and promotional merchandise in Tanzania.",
  url: "https://www.fullmark.co.tz",
  domainDisplay: "www.fullmark.co.tz",
  email: "info@fullmark.co.tz",
  location: "Dar es Salaam, Tanzania",
  address: "Mikocheni B, Kinondoni, Dar es Salaam, Tanzania",
  mapsShareUrl: "https://maps.app.goo.gl/HSfjCN8KeR6AnSSYA",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=73+Msikitini+St,+Dar+es+Salaam&ll=-6.7509888,39.2404645&z=17&output=embed",

  // Sourced from the company's BRELA registration extract — confirm before launch.
  phoneDisplay: "+255 657 111 191",
  phoneHref: "tel:+255657111191",
  // Confirm this is the WhatsApp business number — digits only, country code first, no "+".
  whatsappNumber: "255657111191",
};

/** Business hours — shown on the site and mirrored into LocalBusiness structured data. */
export const openingHours = [
  { days: "Monday – Friday", time: "8:30 AM – 5:30 PM" },
  { days: "Saturday", time: "9:00 AM – 1:00 PM" },
  { days: "Sunday & public holidays", time: "By appointment" },
];

/** schema.org OpeningHoursSpecification — 24h times, appointment-only days excluded. */
export const openingHoursSpecification = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:30",
    closes: "17:30",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Saturday"],
    opens: "09:00",
    closes: "13:00",
  },
];

export const defaultWhatsAppMessage =
  "Hello Fullmark Solutions. I would like to request more information about your branding and advertising services.";

export function waLink(message: string = defaultWhatsAppMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Our Process", href: "/our-process" },
  { label: "Contact", href: "/contact" },
];
