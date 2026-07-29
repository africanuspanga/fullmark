import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { services, getService } from "@/lib/services";
import { site, waLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Tanzania`,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}/` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const whatsappMessage = `Hello Fullmark Solutions. I would like to enquire about ${service.title}.`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${site.url}/services/${service.slug}`,
      },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.short,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Tanzania" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, serviceJsonLd]) }}
      />

      <PageHero eyebrow={`Services — ${service.title}`} title={service.heroTitle} lead={service.intro}>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/request-a-quote" size="lg">
            {service.cta}
            <ArrowRight className="size-4" />
          </ButtonLink>
          <ButtonLink href={waLink(whatsappMessage)} external variant="whatsapp" size="lg">
            <Image src="/whatsapp.png" alt="" width={20} height={20} className="size-5" />
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      {/* Offerings */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <Reveal className="lg:col-span-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:sticky lg:top-28">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-brand-light via-mist to-leaf-light">
                    <service.icon className="size-16 text-brand/50" strokeWidth={1.25} />
                    <p className="font-display font-semibold text-ink-soft">{service.title}</p>
                  </div>
                )}
              </div>
            </Reveal>

            <div className="lg:col-span-3">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  What we deliver
                </h2>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {service.offerings.map((offering) => (
                    <li
                      key={offering}
                      className="flex items-center gap-3 rounded-xl border border-line bg-mist px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-brand/40"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {offering}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {service.extraSections?.map((section) => (
                <Reveal key={section.heading} className="mt-12">
                  <h3 className="font-display text-xl font-bold text-ink">{section.heading}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-soft"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}

              {service.note && (
                <Reveal className="mt-10">
                  <p className="rounded-2xl border-l-4 border-leaf bg-leaf-light p-5 text-sm leading-relaxed text-ink">
                    {service.note}
                  </p>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-ink">Explore more services</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                      <s.icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-ink">{s.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{s.short}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-ink-soft transition-colors group-hover:text-brand" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={service.cta}
        body="Share your requirements and our team will respond with the right options, materials and pricing for your project."
      />
    </>
  );
}
