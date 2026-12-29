"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, UtensilsCrossed } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant.config";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const { hero } = restaurantConfig;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-background pt-24 pb-16 sm:min-h-screen"
    >
      {/* Parallax Background Photograph */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Editorial Gradient Overlays for Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#11100E]/95 via-[#11100E]/72 to-[#11100E]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11100E] via-transparent to-[#11100E]/55"
      />

      {/* Foreground Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent"
          >
            <span className="h-px w-8 bg-accent/80" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.85rem] font-medium leading-[1.03] tracking-[-0.015em] text-foreground sm:text-6xl lg:text-[4.85rem]"
          >
            {hero.headline}{" "}
            <span className="block italic text-accent">
              {hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a href={hero.primaryCta.href}>
              <Button size="lg" className="w-full sm:w-auto">
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                {hero.primaryCta.label}
              </Button>
            </a>
            <a href={hero.secondaryCta.href}>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                {hero.secondaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </motion.div>

          {/* Subtle Hospitality Attributes */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-foreground/15 pt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            {hero.highlightBadges.map((badge) => (
              <li key={badge} className="flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent/80"
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.7 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-muted/80 transition-colors hover:text-accent sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
