import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const testimonials = [
  {
    name: "Saleh Mahmound",
    title: "Marketing Manager",
    quote:
      "Fullmark branded our entire delivery fleet on a tight deadline. The graphics are sharp, durable and the installation was flawless from the first vehicle to the last.",
  },
  {
    name: "John Mwakibinga",
    title: "Head of Marketing & Communications",
    quote:
      "From the exhibition booth to the roll-up banners, everything arrived on time and looked exactly like the approved designs. Our stand was the most visible at the trade fair.",
  },
  {
    name: "Lucy Mjema",
    title: "Brand Manager",
    quote:
      "The colour accuracy on our company profiles and brochures is excellent. Fullmark treats brand guidelines seriously — every print matches our identity perfectly.",
  },
  {
    name: "Anangise Mura",
    title: "Marketing Coordinator",
    quote:
      "They handled our office branding end to end — design, production and installation. The process was clear at every stage and the finishing is beautiful.",
  },
  {
    name: "Solomon Kimaro",
    title: "Sales & Marketing Director",
    quote:
      "We order branded merchandise from Fullmark every quarter. Consistent quality, fair pricing and a team that actually responds fast on WhatsApp.",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="flex h-full w-[20rem] shrink-0 flex-col rounded-2xl border border-line bg-white p-7 sm:w-[24rem]">
      <Quote className="size-7 text-brand" aria-hidden />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 border-t border-line pt-5">
        <div className="mb-2 flex gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-3.5 fill-brand text-brand" aria-hidden />
          ))}
        </div>
        <p className="font-display text-sm font-bold text-ink">{t.name}</p>
        <p className="mt-0.5 text-xs text-ink-soft">{t.title}</p>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients Say About Working With Us"
          align="center"
        />
      </div>
      <div className="relative mt-14 pb-20 lg:pb-28 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max [animation-duration:70s] hover:[animation-play-state:paused]">
          {[0, 1].map((group) => (
            <div key={group} className="flex gap-5 pr-5" aria-hidden={group === 1}>
              {testimonials.map((t) => (
                <TestimonialCard key={`${group}-${t.name}`} t={t} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
