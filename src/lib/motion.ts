// Padrões de animação do projeto. Só transform e opacity (nunca propriedades de layout).
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURACAO = {
  curta: 0.3,
  media: 0.7,
} as const;

export const VIEWPORT = { once: true, amount: 0.2 } as const;

export const GRUPO = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export const ITEM = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: DURACAO.media, ease: EASE } },
};
