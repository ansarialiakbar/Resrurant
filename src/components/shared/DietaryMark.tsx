import type { DietaryType } from "@/types/restaurant";
import { cn } from "@/lib/utils";

interface DietaryMarkProps {
  type: DietaryType;
  showLabel?: boolean;
  className?: string;
}

/**
 * Standard Indian FSSAI Vegetarian (green square with green dot)
 * and Non-Vegetarian (red square with red circle/triangle mark) indicator.
 */
export function DietaryMark({
  type,
  showLabel = false,
  className,
}: DietaryMarkProps) {
  const isVeg = type === "veg";
  const label = isVeg ? "Vegetarian" : "Non-Vegetarian";

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      title={label}
      aria-label={label}
      role="img"
    >
      <span
        className={cn(
          "flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border-[1.5px] bg-[#141210]/90",
          isVeg ? "border-[#2E9E62]" : "border-[#D14942]"
        )}
      >
        {isVeg ? (
          <span className="h-2 w-2 rounded-full bg-[#2E9E62]" />
        ) : (
          <span className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-[#D14942]" />
        )}
      </span>
      {showLabel && (
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.14em]",
            isVeg ? "text-[#63C78F]" : "text-[#EB827D]"
          )}
        >
          {isVeg ? "Veg" : "Non-Veg"}
        </span>
      )}
    </span>
  );
}
