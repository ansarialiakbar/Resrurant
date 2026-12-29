"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant.config";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function AboutSection() {
  const { about } = restaurantConfig;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Story & Interior Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.title}
              align="left"
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-base font-normal leading-relaxed text-foreground/90 sm:text-lg">
                {about.lead}
              </p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {about.story.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Key Restaurant Highlights */}
            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border-subtle pt-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {about.highlights.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-serif text-3xl font-semibold text-accent sm:text-4xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] leading-snug text-muted">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 h-full w-full rounded-sm border border-accent/25 hidden sm:block"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-elevated shadow-2xl">
                <Image
                  src={about.interiorImage}
                  alt={about.interiorImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#11100E]/60 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/20 pt-3 text-[11px] uppercase tracking-[0.2em] text-foreground/90">
                  <span>{restaurantConfig.name}</span>
                  <span className="text-accent">
                    Since {restaurantConfig.establishedYear}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Chef / Founder Editorial Feature */}
        <Reveal delay={0.15} className="mt-20 sm:mt-24 lg:mt-28">
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-sm border border-border-subtle bg-background p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-elevated">
                <Image
                  src={about.chef.image}
                  alt={about.chef.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-4">
              <Quote
                className="h-8 w-8 text-accent/55"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              <blockquote className="mt-4 font-serif text-2xl font-medium italic leading-snug text-foreground sm:text-3xl lg:text-[2.1rem]">
                “{about.chef.quote}”
              </blockquote>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
                {about.chef.bio}
              </p>
              <div className="mt-6 flex items-center gap-4 border-t border-border-subtle pt-5">
                <div>
                  <p className="font-serif text-xl font-semibold text-foreground">
                    {about.chef.name}
                  </p>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                    {about.chef.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
