"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, CalendarDays, Phone } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant.config";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Update active nav item based on section positions
      const scrollPos = window.scrollY + 140;
      const sectionIds = restaurantConfig.navigation.map((n) =>
        n.href.replace("#", "")
      );
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border-subtle bg-[#11100E]/90 py-3 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#11100E]/85 via-[#11100E]/45 to-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#home"
            aria-label={`${restaurantConfig.name} home`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            <BrandLogo compact={scrolled} />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {restaurantConfig.navigation.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors",
                    isActive
                      ? "text-accent"
                      : "text-foreground/80 hover:text-accent"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a href="#reservations" className="hidden sm:inline-flex">
              <Button size="sm" className="uppercase tracking-[0.14em] px-5">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                Book a Table
              </Button>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-surface/60 text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col border-l border-border-subtle bg-[#141210] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-5">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle text-foreground/80 transition-colors hover:border-accent hover:text-accent cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile primary navigation"
                className="mt-8 flex flex-col gap-1"
              >
                {restaurantConfig.navigation.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04, duration: 0.3 }}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-border-subtle/50 py-4 font-serif text-2xl transition-colors",
                      activeHash === item.href
                        ? "text-accent"
                        : "text-foreground hover:text-accent"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[10px] tracking-[0.2em] text-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto space-y-3 pt-8">
                <a
                  href="#reservations"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full"
                >
                  <Button size="lg" className="w-full">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    Book a Table
                  </Button>
                </a>
                <a
                  href={restaurantConfig.contact.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-sm border border-border-subtle py-3 text-xs tracking-widest text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {restaurantConfig.contact.phoneDisplay}
                </a>
                <p className="pt-2 text-center text-[10px] uppercase tracking-[0.18em] text-muted/70">
                  {restaurantConfig.openingHours[0]?.hours}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
