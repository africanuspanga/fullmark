import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Banknote,
  Building2,
  Clock,
  Factory,
  GraduationCap,
  HandHeart,
  Headphones,
  HeartPulse,
  Hotel,
  HousePlus,
  Landmark,
  Lightbulb,
  MapPinned,
  Package,
  Palette,
  Printer,
  Puzzle,
  RadioTower,
  ShoppingBag,
  SlidersHorizontal,
  Truck,
  Wallet,
  Wrench,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { CtaBand } from "@/components/cta-band";
import { CertificatesSection } from "@/components/certificates";
import { Testimonials } from "@/components/testimonials";
import { ButtonLink } from "@/components/ui/button";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Fullmark Solutions | Branding, Advertising and Printing in Tanzania",
  description:
    "Fullmark Solutions provides branding, graphic design, digital printing, large-format printing, indoor and outdoor advertising, event branding and promotional merchandise in Tanzania.",
  alternates: { canonical: "/" },
};

const trustItems = [
  { icon: Palette, label: "Creative Design" },
  { icon: BadgeCheck, label: "Quality Production" },
  { icon: Wrench, label: "Professional Installation" },
  { icon: Truck, label: "Reliable Delivery" },
  { icon: SlidersHorizontal, label: "Customized Solutions" },
  { icon: Headphones, label: "Dedicated Support" },
];

const whyUs = [
  {
    icon: Lightbulb,
    title: "Creative and Experienced Professionals",
    body: "Our team combines strategic thinking, creativity and practical production experience to develop branding solutions that connect with audiences.",
  },
  {
    icon: Award,
    title: "High-Quality Production Standards",
    body: "We pay careful attention to materials, colour accuracy, finishing and durability.",
  },
  {
    icon: Printer,
    title: "Modern Printing Technology",
    body: "Our production process supports professional digital, commercial and large-format printing.",
  },
  {
    icon: Clock,
    title: "Timely Project Delivery",
    body: "We understand the importance of deadlines and manage each project through a clearly defined process.",
  },
  {
    icon: Wallet,
    title: "Competitive Pricing",
    body: "Our clients receive customized solutions designed around their requirements and budgets.",
  },
  {
    icon: Puzzle,
    title: "Customized Branding Solutions",
    body: "Every brand and project is different. We develop solutions around the client's goals, audience and environment.",
  },
  {
    icon: MapPinned,
    title: "Nationwide Installation Capability",
    body: "Fullmark Solutions can coordinate branding and installation projects across Tanzania.",
  },
  {
    icon: Headphones,
    title: "Dedicated Customer Support",
    body: "Clients receive guidance and communication from consultation through production, handover and after-sales support.",
  },
];

const featuredWork = [
  { image: "/images/tshirt-mockup.jpg", label: "Branded Merchandise", alt: "Custom branded t-shirt design mockup" },
  { image: "/images/billboard.jpg", label: "Outdoor Advertising", alt: "Billboard structure ready for campaign artwork" },
  { image: "/images/magazines.jpg", label: "Commercial Printing", alt: "Printed magazines rolled on turquoise background" },
  { image: "/images/screen-printing.jpg", label: "Apparel Production", alt: "Screen printing machine printing garments" },
  { image: "/images/rollup-banners.jpg", label: "Event Displays", alt: "Roll-up banner stands for events" },
  { image: "/images/bus-branding.jpg", label: "Vehicle Branding", alt: "Full vehicle wrap branding on a delivery van" },
];

const industries = [
  { icon: Building2, label: "Corporate Organizations" },
  { icon: Landmark, label: "Government Institutions" },
  { icon: HandHeart, label: "NGOs" },
  { icon: Banknote, label: "Financial Institutions" },
  { icon: GraduationCap, label: "Educational Institutions" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: Factory, label: "Manufacturing" },
  { icon: RadioTower, label: "Telecommunications" },
  { icon: Hotel, label: "Hospitality" },
  { icon: ShoppingBag, label: "Retail" },
  { icon: HousePlus, label: "Real Estate" },
  { icon: Package, label: "FMCG Companies" },
];

const processSteps = [
  { title: "Consultation", body: "We discuss your goals, brand, audience, requirements, budget and timeline." },
  { title: "Creative Design", body: "Our design team develops concepts and visual solutions aligned with your objectives." },
  { title: "Client Approval", body: "You review the designs, request revisions and approve the final artwork." },
  { title: "Production", body: "Approved designs move into professional printing, fabrication or customization." },
  { title: "Installation", body: "Our team installs completed branding, signage, graphics or advertising materials." },
  { title: "Project Handover", body: "The completed work is reviewed and formally handed over to you." },
  { title: "After-sales Support", body: "We remain available for maintenance, replacements, updates and future needs." },
];

const values = [
  { title: "Innovation", body: "We explore new ideas, materials, technology and production methods." },
  { title: "Quality", body: "We maintain high standards throughout design, production and installation." },
  { title: "Integrity", body: "We communicate honestly and handle every project responsibly." },
  { title: "Professionalism", body: "We maintain professional conduct, presentation and communication." },
  { title: "Reliability", body: "We honour project commitments and agreed timelines." },
  { title: "Customer Satisfaction", body: "We work to understand and meet each client's expectations." },
  { title: "Teamwork", body: "We combine the strengths of our team and collaborate closely with clients." },
  { title: "Excellence", body: "We continually pursue better creative and production outcomes." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Trust statement */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHeading
              eyebrow="One Partner, Every Touchpoint"
              title="We Make Brands Visible"
              lead="From the first design concept to final production and installation, Fullmark Solutions provides complete branding and advertising support under one roof. We combine creativity, technology and quality craftsmanship to deliver branding solutions that increase visibility, strengthen customer engagement and create lasting impressions."
            />
            <Reveal delay={0.1}>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                {trustItems.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-mist px-4 py-4 transition-colors hover:border-brand/40 hover:bg-brand-light/50"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-deep shadow-sm">
                      <item.icon className="size-5" />
                    </span>
                    <span className="text-sm font-semibold text-ink">{item.label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Services"
              title="Everything Your Brand Needs"
              lead="Whether you are launching a new business, refreshing an existing identity, branding a fleet, preparing for an exhibition or producing marketing materials, Fullmark Solutions can manage the entire project."
            />
            <Reveal delay={0.15}>
              <ButtonLink href="/services" variant="outline">
                View All Services
                <ArrowRight className="size-4" />
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={Math.min(i % 3, 2) * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="/images/screen-printing.jpg"
                  alt="Screen printing production at work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -right-4 -bottom-6 hidden rounded-2xl bg-brand p-6 text-white shadow-xl sm:block lg:-right-8">
                <p className="font-display text-lg font-bold">Design. Print. Install.</p>
                <p className="mt-1 text-sm text-white/80">End-to-end, under one roof.</p>
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="About Fullmark Solutions"
                title="Ideas Transformed Into Impactful Brand Experiences"
                lead="Fullmark Solutions is a full-service branding, advertising and visual-communication company dedicated to helping businesses build powerful and memorable brands."
              />
              <Reveal delay={0.1}>
                <p className="mt-5 leading-relaxed text-ink-soft">
                  By combining creativity, technology and quality craftsmanship, we offer
                  end-to-end support — from concept development and design to production,
                  installation and campaign management.
                </p>
                <ButtonLink href="/about" variant="dark" className="mt-8">
                  Learn More About Us
                  <ArrowRight className="size-4" />
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Why Fullmark"
            title="Why Businesses Choose Fullmark Solutions"
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i % 4, 3) * 0.06}>
                <div className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand-deep transition-colors group-hover:bg-brand group-hover:text-white">
                    <item.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured Work"
              title="Work That Gets Brands Noticed"
              lead="Explore selected Fullmark Solutions capabilities across branding, printing, signage, events, merchandise and visual communication."
            />
            <Reveal delay={0.15}>
              <ButtonLink href="/portfolio" variant="outline">
                View Our Portfolio
                <ArrowRight className="size-4" />
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredWork.map((work, i) => (
              <Reveal key={work.label} delay={Math.min(i % 3, 2) * 0.08}>
                <Link
                  href="/portfolio"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between">
                    <span className="font-display font-bold text-white">{work.label}</span>
                    <span className="flex size-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors group-hover:bg-brand">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Industries */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Industries"
            title="Branding Solutions for Every Industry"
            lead="Our solutions are adapted to each client's environment, audience, communication requirements and operational scale."
            align="center"
          />
          <Reveal delay={0.1} className="mt-12">
            <ul className="flex flex-wrap justify-center gap-3">
              {industries.map((ind) => (
                <li key={ind.label}>
                  <Link
                    href="/industries"
                    className="flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-brand hover:text-brand-dark hover:shadow-md"
                  >
                    <ind.icon className="size-4 text-brand" />
                    {ind.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Process"
              title="From the First Idea to Final Installation"
            />
            <Reveal delay={0.15}>
              <ButtonLink href="/our-process" variant="outline">
                See the Full Process
                <ArrowRight className="size-4" />
              </ButtonLink>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.title} delay={Math.min(i % 4, 3) * 0.06}>
                <div className="relative">
                  <span className="text-stroke font-display text-6xl font-extrabold select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.18}>
              <Link
                href="/request-a-quote"
                className="group flex h-full min-h-40 flex-col justify-between rounded-2xl bg-brand p-6 text-white transition-all hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/25"
              >
                <span className="font-display text-lg font-bold">
                  Start your project today
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  Request a Quote
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-charcoal">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Our Values"
            title="The Values Behind Our Work"
            align="center"
            dark
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <div key={value.title} className="bg-charcoal p-7 transition-colors hover:bg-ink">
                <span className="font-display text-sm font-bold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <CertificatesSection />

      {/* Closing CTA */}
      <CtaBand
        title="Your Brand Deserves to Be Seen"
        body="From a single business card to a complete fleet, corporate office, exhibition booth or outdoor campaign, we are ready to turn your ideas into visible results."
      />
    </>
  );
}
