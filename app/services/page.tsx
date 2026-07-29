import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Branding, Printing and Advertising Services",
  description:
    "Fullmark Solutions provides everything organizations need to design, produce, display and distribute their brand — branding, graphic design, printing, advertising, events, merchandise and more.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete Branding, Advertising and Printing Services"
        lead="Fullmark Solutions provides everything organizations need to design, produce, display and distribute their brand. Our services can be commissioned individually or combined into one complete project covering design, production, installation and campaign management."
      />

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={Math.min(i % 3, 2) * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
