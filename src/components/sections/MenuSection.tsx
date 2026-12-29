"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X, RotateCcw } from "lucide-react";
import {
  DEMO_THEME_CHANGE_EVENT,
  getDemoThemeById,
  getStoredDemoTheme,
  type DemoThemePreset,
} from "@/config/demo-themes";
import { menuCategories, menuItems } from "@/data/menu";
import type { DietaryType, MenuCategoryId } from "@/types/restaurant";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MenuItemCard } from "@/components/shared/MenuItemCard";
import { DietaryMark } from "@/components/shared/DietaryMark";
import { Button } from "@/components/ui/button";

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategoryId>("all");
  const [dietaryFilter, setDietaryFilter] = useState<"all" | DietaryType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const autoAppliedVegRef = useRef(false);

  // Gently sync the menu filter when the demo Pure-Veg preset is active
  useEffect(() => {
    const syncWithPreset = (preset: DemoThemePreset) => {
      if (preset.forceVegOnly) {
        autoAppliedVegRef.current = true;
        setDietaryFilter("veg");
        setSelectedCategory((prev) =>
          prev === "non-vegetarian" ? "vegetarian" : prev
        );
      } else if (autoAppliedVegRef.current) {
        autoAppliedVegRef.current = false;
        setDietaryFilter("all");
        setSelectedCategory((prev) =>
          prev === "vegetarian" ? "all" : prev
        );
      }
    };

    const initialPreset = getDemoThemeById(getStoredDemoTheme());
    if (initialPreset.forceVegOnly) {
      syncWithPreset(initialPreset);
    }

    const handleThemeChange = (event: Event) => {
      const customEvent = event as CustomEvent<DemoThemePreset>;
      if (customEvent.detail) {
        syncWithPreset(customEvent.detail);
      }
    };

    window.addEventListener(DEMO_THEME_CHANGE_EVENT, handleThemeChange);
    return () => {
      window.removeEventListener(DEMO_THEME_CHANGE_EVENT, handleThemeChange);
    };
  }, []);

  const handleCategorySelect = (id: MenuCategoryId) => {
    setSelectedCategory(id);
    if (id === "vegetarian") {
      setDietaryFilter("veg");
    } else if (id === "non-vegetarian") {
      setDietaryFilter("non-veg");
    } else if (dietaryFilter === "veg" || dietaryFilter === "non-veg") {
      // keep explicit toggle active when switching between dish courses
    }
  };

  const handleDietaryToggle = (target: DietaryType) => {
    autoAppliedVegRef.current = false;
    setDietaryFilter((prev) => {
      const next = prev === target ? "all" : target;
      if (
        (selectedCategory === "vegetarian" && next !== "veg") ||
        (selectedCategory === "non-vegetarian" && next !== "non-veg")
      ) {
        setSelectedCategory("all");
      }
      return next;
    });
  };

  const resetFilters = () => {
    autoAppliedVegRef.current = false;
    setSelectedCategory("all");
    setDietaryFilter("all");
    setSearchQuery("");
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return menuItems.filter((item) => {
      // Dietary filter
      if (dietaryFilter !== "all" && item.dietary !== dietaryFilter) {
        return false;
      }

      // Category filter
      if (selectedCategory === "vegetarian" && item.dietary !== "veg") {
        return false;
      }
      if (selectedCategory === "non-vegetarian" && item.dietary !== "non-veg") {
        return false;
      }
      if (
        selectedCategory !== "all" &&
        selectedCategory !== "vegetarian" &&
        selectedCategory !== "non-vegetarian" &&
        item.category !== selectedCategory
      ) {
        return false;
      }

      // Search filter
      if (query) {
        const searchable =
          `${item.name} ${item.description} ${item.category} ${item.dietary}`.toLowerCase();
        return searchable.includes(query);
      }

      return true;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== "all" || dietaryFilter !== "all" || searchQuery !== "";

  return (
    <section
      id="menu"
      className="relative bg-background py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Our Kitchen Menu"
          title="Curated for every palate at the table"
          description="Browse vegetarian classics, charcoal-grilled non-vegetarian plates, sealed dum biryanis, artisan breads, beverages, and desserts. All prices in INR (excl. taxes)."
        />

        {/* Controls Bar: Search + Veg / Non-Veg Toggles */}
        <div className="mt-12 flex flex-col gap-4 rounded-sm border border-border-subtle bg-surface/80 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients (e.g. Paneer, Biryani)..."
              aria-label="Search menu items"
              className="h-11 w-full rounded-sm border border-border-subtle bg-background/80 pl-10 pr-10 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Dietary Quick Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleDietaryToggle("veg")}
              aria-pressed={dietaryFilter === "veg"}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer",
                dietaryFilter === "veg"
                  ? "border-[#2E9E62] bg-[#2E9E62]/15 text-[#7AD9A5]"
                  : "border-border-subtle bg-background/50 text-foreground/80 hover:border-[#2E9E62]/50"
              )}
            >
              <DietaryMark type="veg" />
              <span>Veg Only</span>
            </button>

            <button
              type="button"
              onClick={() => handleDietaryToggle("non-veg")}
              aria-pressed={dietaryFilter === "non-veg"}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer",
                dietaryFilter === "non-veg"
                  ? "border-[#D14942] bg-[#D14942]/15 text-[#F4A19C]"
                  : "border-border-subtle bg-background/50 text-foreground/80 hover:border-[#D14942]/50"
              )}
            >
              <DietaryMark type="non-veg" />
              <span>Non-Veg Only</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-11 items-center gap-1.5 rounded-sm px-3 text-xs font-medium text-muted transition-colors hover:text-accent cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {menuCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleCategorySelect(cat.id)}
                className={cn(
                  "relative shrink-0 whitespace-nowrap rounded-sm border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer",
                  active
                    ? "border-accent bg-accent text-[#11100E] font-semibold"
                    : "border-border-subtle bg-surface/60 text-foreground/75 hover:border-accent/45 hover:text-accent"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Results Meta */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <p>
            Showing{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {filteredItems.length}
            </span>{" "}
            {filteredItems.length === 1 ? "dish" : "dishes"}
            {dietaryFilter !== "all" && (
              <>
                {" "}
                •{" "}
                <span className="text-accent">
                  {dietaryFilter === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                </span>
              </>
            )}
          </p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <DietaryMark type="veg" /> Vegetarian
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DietaryMark type="non-veg" /> Non-Vegetarian
            </span>
          </div>
        </div>

        {/* Dish Cards Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="mt-10 rounded-sm border border-border-subtle bg-surface/70 px-6 py-16 text-center">
            <p className="font-serif text-2xl text-foreground">
              No dishes match your current filter
            </p>
            <p className="mt-2 text-sm text-muted">
              Try clearing your search or switching dietary preferences to view
              the full menu.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={resetFilters}
              className="mt-6"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Show All Dishes
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
