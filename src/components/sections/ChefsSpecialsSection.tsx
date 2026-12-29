"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { chefSpecials } from "@/data/menu";
import { cn, formatInr } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DietaryMark } from "@/components/shared/DietaryMark";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";

export function ChefsSpecialsSection() {
  return (
    <section
      id="specials"
      className="relative overflow-hidden border-y border-border-subtle bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Signature Selection"
          title="Chef’s Specials"
          description="Four emblematic creations from our kitchen — showcased with slow craft, heritage spice profiles, and recommended pairings."
        />

        <div className="mt-16 space-y-20 lg:space-y-28">
          {chefSpecials.map((dish, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal
                key={dish.id}
                delay={0.08}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                {/* Editorial Image */}
                <div
                  className={cn(
                    "lg:col-span-7",
                    isReversed ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-elevated shadow-2xl">
                    <Image
                      src={dish.image}
                      alt={dish.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#11100E]/60 via-transparent to-transparent"
                    />
                    <span className="absolute left-5 top-5 font-serif text-4xl font-medium text-foreground/85 drop-shadow">
                      0{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Editorial Story Block */}
                <div
                  className={cn(
                    "lg:col-span-5",
                    isReversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <DietaryMark type={dish.dietary} showLabel />
                    <span className="h-3 w-px bg-border-subtle" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Chef’s Signature
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                    {dish.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {dish.description}
                  </p>

                  {dish.pairingNote && (
                    <div className="mt-5 border-l-2 border-accent/60 pl-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                        Suggested Pairing
                      </p>
                      <p className="mt-1 text-sm italic text-foreground/85">
                        {dish.pairingNote}
                      </p>
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                        {dish.servingInfo ?? "Signature Plate"}
                      </p>
                      <p className="font-serif text-3xl font-semibold text-accent tabular-nums">
                        {formatInr(dish.priceInr)}
                      </p>
                    </div>

                    <a href="#reservations">
                      <Button variant="outline" size="sm" className="uppercase tracking-[0.14em]">
                        Reserve to Taste
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
