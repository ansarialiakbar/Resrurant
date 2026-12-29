"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Flame, Sparkles, Award } from "lucide-react";
import type { MenuBadge, MenuItem } from "@/types/restaurant";
import { cn, formatInr } from "@/lib/utils";
import { DietaryMark } from "@/components/shared/DietaryMark";
import { Badge } from "@/components/ui/badge";

interface MenuItemCardProps {
  item: MenuItem;
}

const badgeMeta: Record<
  MenuBadge,
  {
    label: string;
    variant: "bestseller" | "chefSpecial" | "spicy" | "new";
    Icon?: typeof Award;
  }
> = {
  bestseller: { label: "Bestseller", variant: "bestseller", Icon: Award },
  "chef-special": {
    label: "Chef's Special",
    variant: "chefSpecial",
    Icon: Sparkles,
  },
  spicy: { label: "Spicy", variant: "spicy", Icon: Flame },
  new: { label: "New", variant: "new" },
};

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-sm border bg-surface/90 transition-all duration-300",
        item.dietary === "veg"
          ? "border-border-subtle hover:border-[#2E9E62]/45"
          : "border-border-subtle hover:border-[#D14942]/45"
      )}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E]/85 via-[#11100E]/15 to-transparent"
        />

        {/* Dietary indicator pill */}
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-sm bg-[#11100E]/80 px-2 py-1 backdrop-blur-sm border border-white/10">
          <DietaryMark type={item.dietary} showLabel />
        </div>

        {/* Highlight Badges */}
        {item.badges && item.badges.length > 0 && (
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {item.badges.slice(0, 2).map((badgeKey) => {
              const meta = badgeMeta[badgeKey];
              const Icon = meta.Icon;
              return (
                <Badge key={badgeKey} variant={meta.variant} className="backdrop-blur-sm">
                  {Icon && <Icon className="h-3 w-3" aria-hidden="true" />}
                  {meta.label}
                </Badge>
              );
            })}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-accent sm:text-[1.4rem]">
            {item.name}
          </h3>
          <span className="shrink-0 font-serif text-xl font-semibold text-accent tabular-nums">
            {formatInr(item.priceInr)}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border-subtle/80 pt-3.5 text-xs text-muted/90">
          <span>{item.servingInfo ?? "Freshly prepared to order"}</span>
          {item.spiceLevel ? (
            <span
              className="inline-flex items-center gap-0.5"
              title={`Spice level ${item.spiceLevel} of 3`}
              aria-label={`Spice level ${item.spiceLevel} out of 3`}
            >
              {[1, 2, 3].map((level) => (
                <Flame
                  key={level}
                  className={cn(
                    "h-3.5 w-3.5",
                    level <= (item.spiceLevel ?? 0)
                      ? "text-[#D97745] fill-[#D97745]/30"
                      : "text-foreground/20"
                  )}
                  aria-hidden="true"
                />
              ))}
            </span>
          ) : (
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted/70">
              House Classic
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
