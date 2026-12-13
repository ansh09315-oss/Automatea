import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  titleId?: string;
  subtitle?: string;
  align?: "left" | "center";
  surface?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  subtitle,
  align = "left",
  surface = "dark",
  as = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCentered = align === "center";
  const isDark = surface === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl space-y-3",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center rounded-md border px-3 py-1 text-xs font-semibold uppercase tracking-widest",
            isDark
              ? "border-[#2E323B] bg-[#1C1E24] text-[#FFD60A]"
              : "border-[#D0D5DD] bg-[#1C1E21] text-[#FFD60A]"
          )}
        >
          <span>{eyebrow}</span>
        </div>
      )}
      <HeadingTag
        id={titleId}
        className={cn(
          "font-display font-bold tracking-tight",
          as === "h1"
            ? "text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08]"
            : "text-2xl sm:text-3xl lg:text-4xl leading-[1.15]",
          isDark ? "text-[#F8F9FA]" : "text-[#1C1E21]"
        )}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg leading-relaxed",
            isDark ? "text-[#B8BEC8]" : "text-[#4B525D]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
