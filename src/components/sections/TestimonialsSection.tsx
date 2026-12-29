"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star, Info } from "lucide-react";
import { demoTestimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-border-subtle bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Guest Notes"
            title="Kind words around the table"
            description="Illustrative sample testimonials demonstrating how your restaurant’s authentic guest reviews will appear."
            align="left"
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-background/60 text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-background/60 text-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Demo Disclaimer Pill */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-sm border border-accent/30 bg-accent/10 px-3.5 py-2 text-[11px] text-accent">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Fictional demo reviews — replace with verified Google or guest
            feedback when launching for a client.
          </span>
        </div>

        {/* Embla Carousel */}
        <div ref={emblaRef} className="mt-10 overflow-hidden">
          <div className="-ml-5 flex">
            {demoTestimonials.map((item) => (
              <div
                key={item.id}
                className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <article className="flex h-full flex-col rounded-sm border border-border-subtle bg-background/90 p-7 transition-colors hover:border-accent/40 sm:p-8">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-accent text-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-6 w-6 text-accent/30"
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-5 flex-1 font-serif text-xl leading-relaxed text-foreground/90">
                    “{item.quote}”
                  </p>

                  <div className="mt-7 border-t border-border-subtle pt-4">
                    <p className="font-serif text-lg font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-muted">
                      {item.visitContext} • {item.role}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Go to testimonial slide ${idx + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                idx === selectedIndex
                  ? "w-8 bg-accent"
                  : "w-2 bg-foreground/20 hover:bg-foreground/40"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
