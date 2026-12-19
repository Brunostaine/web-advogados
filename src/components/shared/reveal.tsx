"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { DURACAO, EASE, GRUPO, ITEM, VIEWPORT } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

// Entrada suave (sobe e aparece) quando o bloco entra na tela. Roda uma vez.
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURACAO.media, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}

type TagGrupo = "div" | "ul" | "ol";
type TagItem = "div" | "li";

const GRUPOS = { div: m.div, ul: m.ul, ol: m.ol } as const;
const ITENS = { div: m.div, li: m.li } as const;

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  isDecorative?: boolean;
  as?: TagGrupo;
  // true: anima assim que a página carrega (topo da página). Padrão: ao entrar na tela.
  isImmediate?: boolean;
}

// Grupo que faz os filhos (RevealItem) entrarem em cascata.
export function RevealGroup({
  children,
  className,
  as = "div",
  isImmediate = false,
  isDecorative = false,
}: RevealGroupProps) {
  const Tag = GRUPOS[as];
  return (
    <Tag
      className={className}
      aria-hidden={isDecorative || undefined}
      variants={GRUPO}
      initial="hidden"
      {...(isImmediate ? { animate: "visible" } : { whileInView: "visible", viewport: VIEWPORT })}
    >
      {children}
    </Tag>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  as?: TagItem;
}

export function RevealItem({ children, className, as = "div" }: RevealItemProps) {
  const Tag = ITENS[as];
  return (
    <Tag className={className} variants={ITEM}>
      {children}
    </Tag>
  );
}

interface RevealLineProps {
  className?: string;
}

// Linha dourada que "desenha" da esquerda para a direita (usa só transform).
export function RevealLine({ className }: RevealLineProps) {
  return (
    <m.span
      aria-hidden="true"
      className={className}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: DURACAO.media, ease: EASE, delay: 0.15 }}
    />
  );
}
