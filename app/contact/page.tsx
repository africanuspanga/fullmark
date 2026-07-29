import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { Faq, type FaqItem } from "@/components/faq";
import { site, openingHours, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Fullmark Solutions | Request a Branding Quote",
  description:
    "Contact Fullmark Solutions in Dar es Salaam for branding, advertising, printing, event production, promotional materials and visual-communication services.",
  alternates: { canonical: "/contact/" },
};

const faqItems: FaqItem[] = [
  {
    question: "Do you provide both design and production?",
    answer:
      "Yes. Fullmark Solutions can manage the complete process, including concept development, graphic design, production and installation.",
  },
  {
    question: "Can you work with an existing design?",
    answer:
      "Yes. Clients may submit existing artwork for review and production. The files must meet the required size, resolution and print specifications.",
  },
  {
    question: "Do you provide installation?",
    answer:
      "Yes. Installation is available for services such as vehicle branding, office branding, wall graphics, signage, billboards and exhibition displays.",
  },
  {
    question: "Can you deliver projects outside Dar es Salaam?",
    answer:
      "Fullmark Solutions offers nationwide installation capability. Project location, transportation, accommodation and installation requirements should be confirmed during quotation.",
  },
  {
    question: "Do you produce customized branded merchandise?",
    answer:
      "Yes. Items such as T-shirts, caps, pens, diaries, mugs, water bottles, gift bags and corporate gifts can be customized.",
  },
  {
    question: "Can you handle bulk printing orders?",
    answer:
      "Yes. Fullmark Solutions supports both individual and bulk printing requirements. Final pricing depends on quantity, dimensions, material, finishing and delivery requirements.",
  },
  {
    question: "What information is needed for a quotation?",
    answer:
      "Clients should provide the required product, dimensions, quantity, design status, delivery location, deadline and installation requirements.",
  },
  {
    question: "How long does production take?",
    answer:
      "Production time depends on the complexity, quantity, material availability, approval process and installation requirements. The expected timeline should be confirmed in the official quotation.",
  },
  {
    question: "Do you offer large-format and map printing?",
    answer:
      "Yes. Fullmark Solutions provides large-format printing and map printing in several standard and customized sizes.",
  },
  {
    question: "Do you offer document services?",
    answer:
      "Yes. Available secretarial services include photocopying, printing, binding, scanning, typing and lamination.",
  },
];

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    lines: [site.phoneDisplay],
    href: site.phoneHref,
    cta: "Call us",
  },
  {
    icon: Mail,
    title: "Email",
    lines: [site.email],
    href: `mailto:${site.email}`,
    cta: "Write to us",
  },
  {
    icon: MapPin,
    title: "Location",
    lines: ["73 Msikitini St, Mikocheni B", "Dar es Salaam, Tanzania"],
    href: null,
    cta: null,
  },
  {
    icon: Clock,
    title: "Working hours",
    lines: openingHours.map((slot) => `${slot.days}: ${slot.time}`),
    href: null,
    cta: null,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${site.url}/contact/`,
  name: "Contact Fullmark Solutions",
  about: { "@id": `${site.url}/#organization` },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqJsonLd, contactJsonLd]) }}
      />

      <PageHero
        eyebrow="Contact Us"
        title="Let's Make Your Brand Stand Out"
        lead="Contact Fullmark Solutions for branding, advertising, printing, event production, promotional materials and visual-communication services."
      >
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-leaf px-7 py-3.5 font-semibold text-white transition-colors hover:bg-leaf-dark"
        >
          <Image src="/whatsapp.png" alt="" width={20} height={20} className="size-5" />
          Chat on WhatsApp
        </a>
      </PageHero>

      {/* Contact cards + form */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-2">
              {contactCards.map((card, i) => (
                <Reveal key={card.title} delay={0.06 * i}>
                  <div className="flex items-start gap-5 rounded-2xl border border-line bg-white p-6">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                      <card.icon className="size-5.5" />
                    </span>
                    <div>
                      <h2 className="font-display text-base font-bold text-ink">{card.title}</h2>
                      {card.lines.map((line) => (
                        <p key={line} className="mt-1 text-sm text-ink-soft">
                          {line}
                        </p>
                      ))}
                      {card.href && card.cta && (
                        <a
                          href={card.href}
                          className="mt-2 inline-block text-sm font-semibold text-brand-dark hover:underline"
                        >
                          {card.cta} →
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.24}>
                <div className="overflow-hidden rounded-2xl border border-line bg-white">
                  <iframe
                    src={site.mapsEmbedUrl}
                    title="Fullmark Solutions office location — 73 Msikitini St, Dar es Salaam"
                    className="aspect-[4/3] w-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href={site.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border-t border-line px-4 py-3.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-light"
                  >
                    <MapPin className="size-4" />
                    Get directions on Google Maps
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-3">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            lead="Answers to the questions we hear most often. Can't find what you need? Ask us on WhatsApp."
            align="center"
          />
          <Reveal delay={0.1} className="mt-12">
            <Faq items={faqItems} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
