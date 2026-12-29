"use client";

import { Flame, Leaf, ChefHat, Users, Sparkles, Heart } from "lucide-react";
import { experiencePillars } from "@/data/experience";
import type { ExperiencePillar } from "@/types/restaurant";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

const iconMap: Record<ExperiencePillar["icon"], typeof Flame> = {
  flame: Flame,
  leaf: Leaf,
  chef: ChefHat,
  users: Users,
  sparkles: Sparkles,
  heart: Heart,
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="The Dining Experience"
          title="Every detail composed for comfort and flavour"
          description="From the aroma at the door to the warmth of the farewell, Saffron & Ember is designed to make ordinary evenings feel celebratory."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3">
          {experiencePillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon];
            return (
              <Reveal
                key={pillar.id}
                delay={idx * 0.05}
                className="group flex flex-col bg-surface/95 p-8 transition-colors duration-300 hover:bg-surface-elevated"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-accent/35 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-lg tracking-widest text-muted/60">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-foreground transition-colors group-hover:text-accent">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
