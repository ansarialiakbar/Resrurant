import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-accent text-[#11100E] hover:bg-accent-hover shadow-[0_6px_24px_rgba(201,154,78,0.22)]",
        outline:
          "border border-foreground/25 bg-transparent text-foreground hover:border-accent hover:text-accent",
        ghost:
          "text-foreground/80 hover:text-accent hover:bg-foreground/5",
        subtle:
          "bg-surface-elevated text-foreground border border-border-subtle hover:border-accent/50 hover:text-accent",
        whatsapp:
          "bg-[#1F8A52] text-white hover:bg-[#259E5F] shadow-[0_6px_20px_rgba(31,138,82,0.24)]",
      },
      size: {
        default: "h-11 px-6 rounded-sm",
        sm: "h-9 px-4 text-xs rounded-sm",
        lg: "h-12 px-8 text-sm rounded-sm uppercase tracking-[0.14em]",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
