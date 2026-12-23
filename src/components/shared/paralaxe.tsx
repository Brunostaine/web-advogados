"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";

interface ParalaxeProps {
  children: ReactNode;
  className?: string;
  // Quantos px o bloco anda para cada lado enquanto cruza a tela. Negativo inverte o sentido.
  distancia?: number;
  isDecorative?: boolean;
}

// Paralaxe de profundidade: o bloco anda um pouco diferente da página enquanto ela rola.
export function Paralaxe({ children, className, distancia = 40, isDecorative = false }: ParalaxeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distancia, -distancia]);

  return (
    <m.div
      ref={ref}
      aria-hidden={isDecorative || undefined}
      style={reduzir ? undefined : { y }}
      className={className}
    >
      {children}
    </m.div>
  );
}
