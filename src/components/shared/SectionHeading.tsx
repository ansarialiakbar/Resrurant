import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent",
          isCentered && "justify-center"
        )}
      >
        <span className="h-px w-7 bg-accent/60" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCentered && (
          <span className="h-px w-7 bg-accent/60" aria-hidden="true" />
        )}
      </div>
      <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.01em] text-foreground sm:text-5xl lg:text-[3.4rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
