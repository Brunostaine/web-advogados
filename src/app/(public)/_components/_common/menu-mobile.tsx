"use client";

import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HEADER_CTA, NAV_LINKS } from "@/config/conteudo";

export function MenuMobile() {
  const [isOpen, setIsOpen] = useState(false);

  function handleClose() {
    setIsOpen(false);
  }

  return (
    <div
      className="md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape") handleClose();
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="menu-mobile"
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setIsOpen((current) => !current)}
        className="flex size-11 items-center justify-center rounded-sm text-gold-300"
      >
        {isOpen ? <XIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
      </button>

      {isOpen ? (
        <nav
          id="menu-mobile"
          aria-label="Menu principal"
          className="absolute inset-x-0 top-full border-b border-rule-dark bg-navy-900 px-5 pt-2 pb-6"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleClose}
                  className="flex min-h-12 items-center border-b border-rule-dark text-base font-medium text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            onClick={handleClose}
            className={buttonVariants({
              variant: "gold",
              size: "cta",
              className: "mt-5 w-full",
            })}
          >
            {HEADER_CTA}
          </a>
        </nav>
      ) : null}
    </div>
  );
}
