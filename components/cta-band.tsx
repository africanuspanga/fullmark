import Image from "next/image";
import { Phone, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { site, waLink } from "@/lib/site";

type CtaBandProps = {
  title?: string;
  body?: string;
};

export function CtaBand({
  title = "Ready to Make Your Brand Impossible to Ignore?",
  body = "Tell us what you need, and our team will help you plan, design, produce and install the right branding solution.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div
        className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-brand/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-leaf/15 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">{body}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="/request-a-quote" size="lg">
              Request a Quote
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={waLink()} external variant="whatsapp" size="lg">
              <Image src="/whatsapp.png" alt="" width={20} height={20} className="size-5" />
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href={site.phoneHref} external variant="ghost-light" size="lg">
              <Phone className="size-4" />
              Call Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
