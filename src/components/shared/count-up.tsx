"use client";

import { useEffect, useRef } from "react";

interface CountUpProps {
  // Texto final, ex.: "25+". O número é contado e o resto (sufixo) fica igual.
  valor: string;
  className?: string;
}

const DURACAO_MS = 1400;

// Conta de 0 até o valor quando entra na tela. O HTML já nasce com o valor final
// (sem JavaScript ou com "reduzir movimento", o número final aparece direto).
export function CountUp({ valor, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const elemento = ref.current;
    const partes = /^(\d+)(.*)$/.exec(valor);
    if (!elemento || !partes) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const alvo = Number(partes[1]);
    const sufixo = partes[2];
    let quadro = 0;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        const inicio = performance.now();
        const passo = (agora: number) => {
          const progresso = Math.min((agora - inicio) / DURACAO_MS, 1);
          const suave = 1 - Math.pow(1 - progresso, 3);
          elemento.textContent = `${Math.round(alvo * suave)}${sufixo}`;
          if (progresso < 1) quadro = requestAnimationFrame(passo);
        };
        elemento.textContent = `0${sufixo}`;
        quadro = requestAnimationFrame(passo);
      },
      { threshold: 0.6 },
    );
    observador.observe(elemento);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [valor]);

  return (
    <span ref={ref} className={className}>
      {valor}
    </span>
  );
}
