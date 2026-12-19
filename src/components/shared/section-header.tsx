import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  text?: string;
  isDark?: boolean;
  className?: string;
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  text,
  isDark = false,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn("flex max-w-[760px] flex-col gap-4", className)}>
      <p
        className={cn(
          "text-[13px] font-bold tracking-[0.16em] uppercase",
          isDark ? "text-gold-300" : "text-gold-800",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "font-serif text-[38px] leading-[1.08] font-medium md:text-5xl lg:text-[58px]",
          isDark ? "text-cream" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={cn(
            "text-[17px] leading-[1.6]",
            isDark ? "text-mist" : "text-graphite",
          )}
        >
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}
