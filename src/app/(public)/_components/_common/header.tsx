import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { HEADER_CTA, NAV_LINKS } from "@/config/conteudo";
import { MenuMobile } from "./menu-mobile";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule-dark bg-navy-900/95 backdrop-blur">
      <Container className="relative flex items-center justify-between py-4">
        <a href="#inicio">
          <Logo />
          <span className="sr-only"> (início da página)</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-cream transition-colors hover:text-gold-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className={buttonVariants({
            variant: "gold",
            size: "cta",
            className: "hidden md:inline-flex",
          })}
        >
          {HEADER_CTA}
        </a>

        <MenuMobile />
      </Container>
    </header>
  );
}
