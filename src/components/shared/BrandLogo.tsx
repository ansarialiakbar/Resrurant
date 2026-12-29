import { cn } from "@/lib/utils";
import { restaurantConfig } from "@/config/restaurant.config";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span
        aria-hidden="true"
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-accent/60 bg-accent/10 font-serif text-sm font-semibold tracking-wider text-accent"
      >
        <span className="leading-none">{restaurantConfig.monogram}</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold tracking-[0.06em] text-foreground sm:text-2xl">
          {restaurantConfig.name}
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.26em] text-muted">
            Est. {restaurantConfig.establishedYear} • Kitchen & Dining
          </span>
        )}
      </span>
    </span>
  );
}
