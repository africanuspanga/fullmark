import type { Metadata } from "next";
import {
  Banknote,
  Building2,
  Factory,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Hotel,
  HousePlus,
  Landmark,
  Package,
  RadioTower,
  ShoppingBag,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Fullmark Solutions delivers branding, printing and advertising solutions adapted to corporate, government, NGO, financial, education, healthcare, retail and FMCG environments across Tanzania.",
  alternates: { canonical: "/industries/" },
};

const industries = [
  {
    icon: Building2,
    title: "Corporate Organizations",
    body: "Corporate identity, office branding, reports, presentation materials, signage and branded merchandise.",
  },
  {
    icon: Landmark,
    title: "Government Institutions",
    body: "Official publications, event branding, signage, communication materials and institutional printing.",
  },
  {
    icon: HandHeart,
    title: "NGOs",
    body: "Campaign materials, reports, event branding, field-communication materials and awareness displays.",
  },
  {
    icon: Banknote,
    title: "Financial Institutions",
    body: "Branch branding, directional signage, promotional materials, corporate stationery and customer-communication displays.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    body: "School branding, stationery, certificates, banners, signage, graduation materials and event branding.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    body: "Facility signage, directional graphics, informational materials, wall branding and printed communication.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    body: "Factory signage, safety communication, vehicle branding, packaging, labels and corporate materials.",
  },
  {
    icon: RadioTower,
    title: "Telecommunications",
    body: "Retail branding, promotional campaigns, outdoor displays, product-launch materials and branded merchandise.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    body: "Hotel signage, menu printing, wall branding, promotional displays and event materials.",
  },
  {
    icon: ShoppingBag,
    title: "Retail",
    body: "Shop branding, point-of-sale materials, window graphics, signage, labels and promotional displays.",
  },
  {
    icon: HousePlus,
    title: "Real Estate",
    body: "Construction-site branding, project billboards, directional signage, brochures and property marketing materials.",
  },
  {
    icon: Package,
    title: "FMCG Companies",
    body: "Packaging, labels, retail promotions, product activations, branded displays and promotional merchandise.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Solutions Designed for Different Industries"
        lead="Our solutions are adapted to each client's environment, audience, communication requirements and operational scale."
      />

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <Reveal key={industry.title} delay={Math.min(i % 3, 2) * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-light text-brand-deep transition-colors group-hover:bg-brand group-hover:text-white">
                    <industry.icon className="size-5.5" />
                  </span>
                  <h2 className="mt-5 font-display text-lg font-bold text-ink">
                    {industry.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{industry.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Don't See Your Industry?"
        body="Every brand and environment is different. Tell us about your organization and we will develop a solution around your goals, audience and operational needs."
      />
    </>
  );
}
