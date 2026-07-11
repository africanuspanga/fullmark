import type { Metadata } from "next";
import Image from "next/image";
import {
  Lightbulb,
  PenTool,
  Factory,
  Wrench,
  Megaphone,
  Headphones,
  Eye,
  Target,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { CertificatesSection } from "@/components/certificates";

export const metadata: Metadata = {
  title: "About Fullmark Solutions | Branding and Advertising Company",
  description:
    "Fullmark Solutions is a full-service branding, advertising and visual-communication company in Dar es Salaam, Tanzania, helping organizations build powerful and memorable brands.",
  alternates: { canonical: "/about" },
};

const completeItems = [
  {
    icon: Lightbulb,
    title: "Concept Development",
    body: "We help clients shape initial ideas into clear creative directions.",
  },
  {
    icon: PenTool,
    title: "Design",
    body: "We create professional and visually consistent artwork.",
  },
  {
    icon: Factory,
    title: "Production",
    body: "We print, fabricate and customize approved materials.",
  },
  {
    icon: Wrench,
    title: "Installation",
    body: "We complete on-site installations where required.",
  },
  {
    icon: Megaphone,
    title: "Campaign Support",
    body: "We help coordinate event, activation and advertising materials.",
  },
  {
    icon: Headphones,
    title: "After-sales Service",
    body: "We continue supporting clients after project completion.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="We Build Brands People Remember"
        lead="Fullmark Solutions is a full-service branding, advertising and visual-communication company helping organizations communicate clearly, increase visibility and build memorable brands."
      />

      {/* Company overview */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <SectionHeading
              eyebrow="Who We Are"
              title="A Complete Branding and Advertising Partner"
              lead="Fullmark Solutions delivers innovative advertising and branding solutions that enhance brand visibility, strengthen customer engagement and create lasting impressions."
            />
            <Reveal delay={0.1}>
              <p className="leading-relaxed text-ink-soft">
                By combining creativity, technology and quality craftsmanship, we provide
                end-to-end branding services — from concept development and creative design to
                printing, fabrication, installation and campaign management.
              </p>
              <p className="mt-5 rounded-2xl border-l-4 border-brand bg-mist p-6 font-display text-lg font-semibold text-ink">
                Our mission is to transform ideas into impactful brand experiences that drive
                business growth.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="scroll-mt-28 bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-charcoal p-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/20 text-brand">
                  <Eye className="size-6" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                  Our Vision
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/70">
                  To become the leading branding and advertising solutions provider in East Africa
                  through innovation, creativity and exceptional customer service.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-brand p-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/20 text-white">
                  <Target className="size-6" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                  Our Mission
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/85">
                  To provide high-quality branding and advertising solutions that help
                  organizations communicate effectively, strengthen their brands and achieve
                  measurable business success.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="/images/large-format-printer.jpg"
                  alt="Large-format printer producing full-colour graphics"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Our Commitment"
                title="Our Commitment to Every Client"
                lead="At Fullmark Solutions, every project is an opportunity to elevate a client's brand."
              />
              <Reveal delay={0.1}>
                <p className="mt-5 leading-relaxed text-ink-soft">
                  We are committed to delivering creative, durable and high-impact branding
                  solutions that help our clients stand out in competitive markets.
                </p>
                <p className="mt-4 leading-relaxed text-ink-soft">
                  Our responsibility extends beyond producing attractive materials. We aim to
                  provide solutions that are practical, consistent, professionally installed and
                  aligned with each client's business objectives.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What makes Fullmark complete */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="End to End"
            title="What Makes Fullmark Complete"
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {completeItems.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i % 3, 2) * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-light text-brand-deep transition-colors group-hover:bg-brand group-hover:text-white">
                    <item.icon className="size-5.5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Licensed & registered */}
      <CertificatesSection />

      <CtaBand />
    </>
  );
}
