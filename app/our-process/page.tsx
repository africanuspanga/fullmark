import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Process | From Brief to Completion",
  description:
    "Fullmark Solutions manages every project through a clear seven-stage process: consultation, creative design, client approval, production, installation, handover and after-sales support.",
  alternates: { canonical: "/our-process/" },
};

const stages = [
  {
    title: "Consultation",
    intro: "We start by understanding your business and what the project needs to achieve.",
    points: [
      "Understand the client's business",
      "Identify project objectives",
      "Confirm required products and services",
      "Review location and installation requirements",
      "Discuss budget and deadline",
      "Collect branding assets",
    ],
  },
  {
    title: "Creative Design",
    intro: "Our design team develops concepts and visual solutions aligned with your objectives.",
    points: [
      "Develop initial concepts",
      "Create appropriate layouts",
      "Select materials and production specifications",
      "Prepare mockups",
      "Present the proposed direction",
    ],
  },
  {
    title: "Client Approval",
    intro: "Nothing moves to production until you have reviewed and approved the final artwork.",
    points: [
      "Collect feedback",
      "Complete agreed revisions",
      "Confirm dimensions, text and colours",
      "Obtain written approval before production",
    ],
  },
  {
    title: "Production",
    intro: "Approved designs move into professional printing, fabrication or customization.",
    points: [
      "Prepare print-ready artwork",
      "Print, fabricate or customize the approved items",
      "Complete quality checks",
      "Prepare items for delivery or installation",
    ],
  },
  {
    title: "Installation",
    intro: "Our team completes on-site installation with attention to alignment and finishing.",
    points: [
      "Schedule the installation",
      "Prepare surfaces and locations",
      "Install graphics, signage or displays",
      "Inspect alignment, finishing and visibility",
    ],
  },
  {
    title: "Project Handover",
    intro: "The completed work is reviewed together and formally handed over.",
    points: [
      "Review completed work with the client",
      "Confirm that agreed deliverables are complete",
      "Provide care or maintenance guidance where necessary",
    ],
  },
  {
    title: "After-sales Support",
    intro: "Our support continues well after the project is complete.",
    points: [
      "Assist with updates and replacements",
      "Address approved production issues",
      "Support future expansion or rebranding requirements",
    ],
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="A Clear Process From Brief to Completion"
        lead="Our structured process ensures that every project moves efficiently from initial consultation to creative approval, production, installation and final handover."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <ol className="relative space-y-12 lg:space-y-16">
            <span
              className="absolute top-2 bottom-2 left-6 hidden w-px bg-line sm:block"
              aria-hidden
            />
            {stages.map((stage, i) => (
              <li key={stage.title} className="relative sm:pl-24">
                <Reveal>
                  <span
                    className="absolute top-0 left-0 hidden size-12 items-center justify-center rounded-full border-2 border-brand bg-white font-display text-sm font-bold text-brand-dark sm:flex"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="rounded-3xl border border-line bg-mist p-8 transition-shadow hover:shadow-lg lg:p-10">
                    <p className="font-display text-sm font-bold text-brand-dark sm:hidden">
                      Step {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:mt-0">
                      {stage.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-ink-soft">{stage.intro}</p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {stage.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Ready to Start the Process?"
        body="Tell us about your project and we will guide it from the first consultation through design, production, installation and handover."
      />
    </>
  );
}
