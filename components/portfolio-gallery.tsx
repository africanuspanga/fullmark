"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ImageIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type PortfolioItem = {
  title: string;
  category: string;
  description: string;
  image: string | null;
  alt: string;
};

type PortfolioGalleryProps = {
  items: PortfolioItem[];
};

export function PortfolioGallery({ items }: PortfolioGalleryProps) {
  const categories = ["All Projects", ...Array.from(new Set(items.map((i) => i.category)))];
  const [active, setActive] = useState("All Projects");
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);

  const visible =
    active === "All Projects" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter portfolio by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm font-semibold transition-all",
              active === cat
                ? "border-brand bg-brand text-white shadow-md shadow-brand/20"
                : "border-line bg-white text-ink-soft hover:border-brand/50 hover:text-ink"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.div
              key={item.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              {item.image ? (
                <button
                  type="button"
                  onClick={() => setLightbox(item)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl text-left"
                  aria-label={`View ${item.title}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5">
                    <p className="text-xs font-semibold tracking-widest text-brand uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-white/70">{item.description}</p>
                  </div>
                </button>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-2xl border-2 border-dashed border-line bg-mist p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white text-ink-soft/50 shadow-sm">
                    <ImageIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-brand-dark uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{item.description}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox?.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="size-5" />
            </button>
            <motion.figure
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              className="w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={lightbox.image}
                  alt={lightbox.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center">
                <p className="text-xs font-semibold tracking-widest text-brand uppercase">
                  {lightbox.category}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">{lightbox.title}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
