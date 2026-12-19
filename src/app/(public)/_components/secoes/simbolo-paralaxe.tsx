"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

// Símbolo § do hero: sobe um pouco mais devagar que a página (efeito de profundidade).
export function SimboloParalaxe() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -90]);
  const reduzir = useReducedMotion();

  return (
    <m.span
      aria-hidden="true"
      style={reduzir ? undefined : { y }}
      className="pointer-events-none absolute -right-10 -bottom-44 hidden font-serif text-[520px] leading-none text-navy-800 select-none md:block lg:right-16 lg:text-[620px]"
    >
      §
    </m.span>
  );
}
