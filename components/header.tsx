"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav, site, waLink } from "@/lib/site";
import { services } from "@/lib/services";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement strip */}
      <div
        className={cn(
          "flex items-center justify-center overflow-hidden bg-ink text-center transition-all duration-300",
          scrolled ? "h-0" : "h-12 lg:h-10"
        )}
      >
        <p className="px-4 text-xs font-medium tracking-wide text-white/80">
          Branding, printing and advertising solutions for businesses across Tanzania.
        </p>
      </div>

      <div
        className={cn(
          "transition-all duration-300",
          transparent
            ? "bg-transparent"
            : "border-b border-line/60 bg-white/90 shadow-[0_1px_20px_rgba(10,17,18,0.06)] backdrop-blur-xl"
        )}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Fullmark Solutions — Home" className="shrink-0">
            <span
              className={cn(
                "block rounded-xl transition-all",
                transparent && "bg-white/95 px-3 py-2 shadow-sm"
              )}
            >
              <Image
                src="/logo.png"
                alt="Fullmark Solutions"
                width={220}
                height={91}
                priority
                className="h-12 w-auto sm:h-14"
              />
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            {mainNav.map((item) =>
              item.label === "Services" ? (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      transparent
                        ? "text-white/90 hover:bg-white/15 hover:text-white"
                        : "text-ink-soft hover:bg-mist hover:text-ink",
                      pathname.startsWith("/services") && (transparent ? "text-white" : "text-brand-dark")
                    )}
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </Link>
                  {/* Dropdown */}
                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="w-[560px] rounded-2xl border border-line bg-white p-3 shadow-xl shadow-ink/10">
                      <div className="grid grid-cols-2 gap-1">
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-mist"
                          >
                            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-deep transition-colors group-hover/item:bg-brand group-hover/item:text-white">
                              <s.icon className="size-4.5" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-ink">{s.title}</span>
                              <span className="mt-0.5 line-clamp-1 block text-xs text-ink-soft">
                                {s.short}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-2 border-t border-line pt-2">
                        <Link
                          href="/services"
                          className="block rounded-xl p-3 text-center text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-light"
                        >
                          View all services
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    transparent
                      ? "text-white/90 hover:bg-white/15 hover:text-white"
                      : "text-ink-soft hover:bg-mist hover:text-ink",
                    pathname === item.href && (transparent ? "text-white" : "text-brand-dark")
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={site.phoneHref}
              aria-label={`Call us on ${site.phoneDisplay}`}
              className={cn(
                "flex size-10 items-center justify-center rounded-full border transition-colors",
                transparent
                  ? "border-white/30 text-white hover:bg-white/15"
                  : "border-line text-ink-soft hover:border-brand hover:text-brand"
              )}
            >
              <Phone className="size-4" />
            </a>
            <Link
              href="/request-a-quote"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "flex size-11 items-center justify-center rounded-full border lg:hidden",
              transparent ? "border-white/30 text-white" : "border-line text-ink"
            )}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[9rem] bottom-0 z-40 overflow-y-auto bg-white lg:hidden"
            style={{ top: scrolled ? "6rem" : undefined }}
          >
            <nav aria-label="Mobile navigation" className="flex min-h-full flex-col px-6 py-6">
              <ul className="space-y-1">
                {mainNav.map((item) =>
                  item.label === "Services" ? (
                    <li key={item.href}>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-expanded={mobileServicesOpen}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left font-display text-lg font-semibold text-ink hover:bg-mist"
                      >
                        Services
                        <ChevronDown
                          className={cn(
                            "size-5 text-ink-soft transition-transform",
                            mobileServicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <li>
                              <Link
                                href="/services"
                                className="block rounded-lg px-6 py-2.5 text-sm font-semibold text-brand-dark hover:bg-mist"
                              >
                                All Services
                              </Link>
                            </li>
                            {services.map((s) => (
                              <li key={s.slug}>
                                <Link
                                  href={`/services/${s.slug}`}
                                  className="flex items-center gap-3 rounded-lg px-6 py-2.5 text-sm font-medium text-ink-soft hover:bg-mist hover:text-ink"
                                >
                                  <s.icon className="size-4 text-brand" />
                                  {s.title}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-xl px-4 py-3.5 font-display text-lg font-semibold hover:bg-mist",
                          pathname === item.href ? "text-brand-dark" : "text-ink"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>

              <div className="mt-auto space-y-3 border-t border-line pt-6">
                <Link
                  href="/request-a-quote"
                  className="flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 font-semibold text-white"
                >
                  Request a Quote
                </Link>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3.5 font-semibold text-white"
                >
                  <Image src="/whatsapp.png" alt="" width={20} height={20} className="size-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href={site.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-line px-6 py-3 font-semibold text-ink"
                >
                  <Phone className="size-4" />
                  {site.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
