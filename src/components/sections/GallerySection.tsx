"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import type { GalleryItem } from "@/types/restaurant";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";

const galleryCategories: ("All" | GalleryItem["category"])[] = [
  "All",
  "Food",
  "Interiors",
  "Dining",
  "Occasions",
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="relative border-t border-border-subtle bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Visual Journal"
          title="Food, ambience & moments"
          description="A glimpse into our dining room, wood-fired kitchen, botanical bar, and private celebration tables."
        />

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mt-10 flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:justify-center">
          {galleryCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "shrink-0 rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer",
                  active
                    ? "border-accent bg-accent text-[#11100E] font-semibold"
                    : "border-border-subtle bg-background/50 text-foreground/75 hover:border-accent/45 hover:text-accent"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View larger image: ${item.title}`}
                className={cn(
                  "group relative overflow-hidden rounded-sm border border-border-subtle bg-surface-elevated text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer",
                  item.aspect === "wide" && activeCategory === "All"
                    ? "sm:col-span-2 aspect-[16/10]"
                    : "aspect-[4/3]"
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    item.aspect === "wide"
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#11100E]/85 via-[#11100E]/10 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95"
                />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#11100E]/60 text-foreground opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-medium text-foreground">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery preview: ${activeItem.title}`}
            onClick={handleClose}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B0A08]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#181613]/80 text-foreground transition-colors hover:border-accent hover:text-accent sm:right-6 sm:top-6 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#181613]/80 text-foreground transition-colors hover:border-accent hover:text-accent sm:left-6 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#181613]/80 text-foreground transition-colors hover:border-accent hover:text-accent sm:right-6 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-border-subtle bg-surface"
            >
              <div className="relative aspect-[16/10] w-full bg-background">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {activeItem.category}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
                    {activeItem.title}
                  </h3>
                </div>
                <span className="text-xs tracking-widest text-muted tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
