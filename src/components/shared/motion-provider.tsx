"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const carregarRecursos = () => import("./motion-features").then((modulo) => modulo.default);

interface MotionProviderProps {
  children: ReactNode;
}

// reducedMotion="user": quem pediu menos movimento no sistema não vê deslocamentos.
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={carregarRecursos}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
