"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { waLink } from "@/lib/site";
import { Marquee } from "@/components/marquee";
import { services } from "@/lib/services";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 * i, ease: [0.21, 0.47, 0.32, 0.98] as const },
  }),
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink">
      {/* Background video (desktop) / gradient (mobile) */}
      <div className="absolute inset-0" aria-hidden>
        <video
          className="hidden size-full object-cover md:block"
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink/85 md:bg-gradient-to-b md:from-ink/60 md:via-ink/40 md:to-ink/90" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/70 via-ink/25 to-transparent md:block" />
        <div className="absolute inset-0 md:hidden">
          <div className="absolute -top-24 -right-24 size-80 rounded-full bg-brand/25 blur-3xl" />
          <div className="absolute bottom-24 -left-24 size-80 rounded-full bg-leaf/20 blur-3xl" />
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-4 pt-40 pb-16 sm:px-6 lg:px-8">
        <motion.p
          custom={0}
          initial={reduce ? false : "hidden"}
          animate="visible"
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-white uppercase backdrop-blur-sm sm:text-sm"
        >
          <span className="size-2 rounded-full bg-brand" />
          Complete Branding &amp; Advertising Solutions
        </motion.p>

        <motion.h1
          custom={1}
          initial={reduce ? false : "hidden"}
          animate="visible"
          variants={fadeUp}
          className="max-w-4xl font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          Your Brand.{" "}
          <span className="bg-gradient-to-r from-brand to-leaf bg-clip-text text-transparent">
            Everywhere.
          </span>
        </motion.h1>

        <motion.p
          custom={2}
          initial={reduce ? false : "hidden"}
          animate="visible"
          variants={fadeUp}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
        >
          Branding, printing and advertising that make Tanzanian businesses impossible to ignore.
        </motion.p>

        <motion.div
          custom={3}
          initial={reduce ? false : "hidden"}
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/request-a-quote"
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 font-semibold text-white transition-all hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/30"
          >
            Request a Quote
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            Explore Our Services
          </Link>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full px-4 py-4 font-semibold text-white transition-colors hover:text-leaf"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-leaf">
              <Image src="/whatsapp.png" alt="" width={22} height={22} className="size-5.5" />
            </span>
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Bottom marquee */}
      <div className="relative border-t border-white/10 bg-ink/60 py-4 text-white/70 backdrop-blur-sm">
        <Marquee items={services.map((s) => s.title)} />
      </div>

      <ChevronDown
        className="absolute bottom-20 left-1/2 hidden size-6 -translate-x-1/2 animate-bounce text-white/50 lg:block"
        aria-hidden
      />
    </section>
  );
}
