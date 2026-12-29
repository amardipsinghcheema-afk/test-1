import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{eyebrow}</p>
      )}
      <h2 className="font-serif text-3xl leading-[1.15] text-ivory sm:text-4xl lg:text-[44px]">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={cn(
          "h-[1px] w-16 bg-gradient-to-r from-gold via-gold/50 to-transparent",
          align === "center" && "mx-auto bg-gradient-to-r from-transparent via-gold to-transparent"
        )}
      />
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
