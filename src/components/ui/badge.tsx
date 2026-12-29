import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-accent/15 text-accent border border-accent/35",
        bestseller: "bg-[#C99A4E]/20 text-[#E6C587] border border-[#C99A4E]/45",
        chefSpecial:
          "bg-[#F4EFE6]/10 text-[#F4EFE6] border border-[#F4EFE6]/25",
        spicy: "bg-[#C83E37]/20 text-[#F2A19C] border border-[#C83E37]/40",
        new: "bg-[#2E8B57]/20 text-[#86D9AB] border border-[#2E8B57]/40",
        muted: "bg-surface-elevated text-muted border border-border-subtle",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
