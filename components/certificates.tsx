import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const certificates = [
  {
    image: "/certificates/business-licence.png",
    title: "Business Licence",
    body: "Issued by Kinondoni Municipal Council",
  },
  {
    image: "/certificates/brela-registration.png",
    title: "Certificate of Registration",
    body: "Business Names (Registration) Act — BRELA",
  },
  {
    image: "/certificates/certificate-2.png",
    title: "TIN Certificate",
    body: "Taxpayer Identification Number — Tanzania Revenue Authority",
  },
  {
    image: "/certificates/tax-clearance.png",
    title: "Tax Clearance Certificate",
    body: "Issued by the Tanzania Revenue Authority",
  },
  {
    image: "/certificates/certificate-4.png",
    title: "Extract from Register",
    body: "Business registration extract — BRELA",
  },
];

export function CertificatesSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-4 flex justify-center">
          <span className="flex items-center gap-2 rounded-full bg-leaf-light px-4 py-2 text-sm font-semibold text-leaf-dark">
            <ShieldCheck className="size-4" />
            Fully Licensed &amp; Registered in Tanzania
          </span>
        </div>
        <SectionHeading
          eyebrow="Credentials"
          title="A Registered Business You Can Trust"
          lead="Fullmark Solutions is formally registered and licensed to operate in Tanzania, with documentation issued by BRELA, the Tanzania Revenue Authority and Kinondoni Municipal Council."
          align="center"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {certificates.map((cert, i) => (
            <Reveal key={cert.title} delay={Math.min(i, 4) * 0.06}>
              <figure className="group overflow-hidden rounded-2xl border border-line bg-mist transition-shadow hover:shadow-lg">
                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-display text-sm font-bold text-ink">{cert.title}</p>
                  <p className="mt-1 text-xs text-ink-soft">{cert.body}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
