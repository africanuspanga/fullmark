import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone, Globe } from "lucide-react";
import { site, openingHours, waLink } from "@/lib/site";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Vision & Mission", href: "/about#vision" },
  { label: "Our Process", href: "/our-process" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Branding", href: "/services/branding" },
  { label: "Graphic Design", href: "/services/graphic-design" },
  { label: "Indoor Advertising", href: "/services/indoor-advertising" },
  { label: "Outdoor Advertising", href: "/services/outdoor-advertising" },
  { label: "Digital Printing", href: "/services/digital-printing" },
  { label: "Large-Format Printing", href: "/services/large-format-printing" },
  { label: "Events & Activations", href: "/services/events-activations" },
  { label: "Branded Merchandise", href: "/services/branded-merchandise" },
  { label: "Stationery", href: "/services/stationery" },
  { label: "Secretarial Services", href: "/services/secretarial-services" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Fullmark Solutions — Home" className="inline-block rounded-xl bg-white px-4 py-2.5">
              <Image src="/logo.png" alt="Fullmark Solutions" width={160} height={66} className="h-10 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">
              Fullmark Solutions transforms ideas into visible, memorable and high-impact brand
              experiences.
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-dark"
            >
              <Image src="/whatsapp.png" alt="" width={18} height={18} className="size-4.5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Company */}
          <nav aria-label="Company" className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-widest text-brand uppercase">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-widest text-brand uppercase">
              Services
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-widest text-brand uppercase">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                {site.location}
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 transition-colors hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 transition-colors hover:text-white">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 size-4 shrink-0 text-brand" />
                {site.domainDisplay}
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  {openingHours.map((slot) => (
                    <span key={slot.days} className="block">
                      {slot.days}: {slot.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/40">© 2026 Fullmark Solutions. All rights reserved.</p>
          <p className="font-display text-sm font-semibold text-white/60">
            Think Big, <span className="text-brand">Brand Bigger</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
