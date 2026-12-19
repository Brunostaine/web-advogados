import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

type SectionTone = "navy-900" | "navy-800" | "navy-700" | "ivory";

interface SectionProps {
  id?: string;
  tone: SectionTone;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  "navy-900": "bg-navy-900 text-cream",
  "navy-800": "bg-navy-800 text-cream",
  "navy-700": "bg-navy-700 text-cream",
  ivory: "bg-ivory text-navy-900",
};

export function Section({
  id,
  tone,
  labelledBy,
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone === "ivory" ? "light" : "dark"}
      className={cn("scroll-mt-20", TONE_CLASSES[tone], className)}
    >
      <Container className={cn("py-16 md:py-22 lg:py-30", containerClassName)}>
        {children}
      </Container>
    </section>
  );
}
