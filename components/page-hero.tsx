import { Reveal } from "@/components/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div
        className="pointer-events-none absolute -top-40 right-0 size-[28rem] rounded-full bg-brand/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-24 size-[24rem] rounded-full bg-leaf/15 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-44 pb-20 sm:px-6 lg:px-8 lg:pt-52 lg:pb-28">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-widest text-brand uppercase">
            <span className="h-px w-8 bg-brand" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
              {lead}
            </p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
