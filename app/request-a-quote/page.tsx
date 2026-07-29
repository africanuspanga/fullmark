import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPinned, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { QuoteForm } from "@/components/quote-form";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Share your branding, printing or advertising project details and the Fullmark Solutions team will contact you with the appropriate next steps.",
  alternates: { canonical: "/request-a-quote/" },
};

const promises = [
  {
    icon: Clock,
    title: "Fast response",
    body: "Your request goes straight to our team on WhatsApp for a quick reply.",
  },
  {
    icon: ShieldCheck,
    title: "No obligation",
    body: "Quotations are free, and you decide how and when to proceed.",
  },
  {
    icon: MapPinned,
    title: "Nationwide reach",
    body: "We coordinate branding and installation projects across Tanzania.",
  },
];

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Tell Us What You Need"
        lead="Share your project details and our team will review your requirements and contact you with the appropriate next steps."
      />

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <QuoteForm />
            </Reveal>

            <div className="space-y-5">
              {promises.map((p, i) => (
                <Reveal key={p.title} delay={0.08 * i}>
                  <div className="rounded-2xl border border-line bg-white p-6">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                      <p.icon className="size-5" />
                    </span>
                    <h2 className="mt-4 font-display text-base font-bold text-ink">{p.title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.24}>
                <div className="rounded-2xl bg-charcoal p-6 text-white">
                  <h2 className="font-display text-base font-bold">Prefer to talk first?</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                    Chat with our team directly and we will guide you through the options.
                  </p>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-leaf-dark"
                  >
                    <Image src="/whatsapp.png" alt="" width={18} height={18} className="size-4.5" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={site.phoneHref}
                    className="mt-3 block text-sm font-semibold text-brand hover:underline"
                  >
                    or call {site.phoneDisplay}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
