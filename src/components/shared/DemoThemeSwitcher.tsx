"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Leaf, Palette, X } from "lucide-react";
import {
  applyDemoTheme,
  demoThemes,
  getDemoThemeById,
  getStoredDemoTheme,
  type DemoThemeId,
} from "@/config/demo-themes";
import { cn } from "@/lib/utils";

export function DemoThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<DemoThemeId>("fine-dining");
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Restore saved theme after mount to avoid hydration mismatches
  useEffect(() => {
    const stored = getStoredDemoTheme();
    setActiveTheme(stored);
    applyDemoTheme(stored, false);
  }, []);

  // Escape & outside-click dismissal
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [open]);

  const handleSelectTheme = (themeId: DemoThemeId) => {
    setActiveTheme(themeId);
    applyDemoTheme(themeId, true);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const currentPreset = getDemoThemeById(activeTheme);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="demo-theme-popover"
            role="dialog"
            aria-label="Demo theme switcher"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[min(19rem,calc(100vw-2rem))] overflow-hidden rounded-sm border border-border-subtle bg-surface/95 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Demo Mode
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Preview restaurant style presets
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close theme switcher"
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-border-subtle text-muted transition-colors hover:border-accent hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div role="radiogroup" aria-label="Color theme presets" className="p-2">
              {demoThemes.map((preset) => {
                const isSelected = preset.id === activeTheme;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectTheme(preset.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-sm border px-3 py-2.5 text-left transition-colors cursor-pointer",
                      isSelected
                        ? "border-accent/60 bg-accent/10 text-foreground"
                        : "border-transparent text-foreground/85 hover:bg-surface-elevated"
                    )}
                  >
                    {/* Color swatches */}
                    <span
                      aria-hidden="true"
                      className="flex shrink-0 -space-x-1.5"
                    >
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: preset.swatches.bg }}
                      />
                      <span
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: preset.swatches.surface }}
                      />
                      <span
                        className="h-5 w-5 rounded-full border border-white/25"
                        style={{ backgroundColor: preset.swatches.accent }}
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                        <span>{preset.label}</span>
                        {preset.forceVegOnly && (
                          <span className="inline-flex items-center gap-0.5 rounded-sm bg-[#2E8B57]/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#7AD9A5]">
                            <Leaf className="h-2.5 w-2.5" aria-hidden="true" />
                            Veg
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-muted">
                        {preset.subtitle}
                      </span>
                    </span>

                    {isSelected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Pill Trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="demo-theme-popover"
        aria-label={`Switch demo theme (current: ${currentPreset.label})`}
        className="group inline-flex h-10 items-center gap-2 rounded-full border border-border-subtle bg-surface/92 px-3.5 text-xs font-medium text-foreground shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
      >
        <Palette className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span className="hidden sm:inline">{currentPreset.label}</span>
        <span className="sm:hidden">Theme</span>
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full border border-white/25"
          style={{ backgroundColor: currentPreset.swatches.accent }}
        />
      </button>
    </div>
  );
}
