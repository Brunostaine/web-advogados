"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useState, type ReactNode } from "react";
import { RESPOSTAS_INICIAIS, type RespostasTriagem } from "@/lib/triagem/resumo";

// O diálogo (formulário, Zod, Radix) só é baixado quando alguém abre a triagem.
const TriagemDialog = dynamic(() => import("./triagem-dialog").then((m) => m.TriagemDialog));

// Índice dos passos: 0 área, 1 urgência, 2 situação, 3 contato, 4 resultado.
export const PASSO_RESULTADO = 4;

interface TriagemContextValue {
  respostas: RespostasTriagem;
  atualizar: (parcial: Partial<RespostasTriagem>) => void;
  passo: number;
  irPara: (passo: number) => void;
  aberto: boolean;
  abrir: (passo?: number) => void;
  fechar: () => void;
  reiniciar: () => void;
}

const TriagemContext = createContext<TriagemContextValue | null>(null);

export function useTriagem(): TriagemContextValue {
  const contexto = useContext(TriagemContext);
  if (!contexto) throw new Error("useTriagem precisa estar dentro de TriagemProvider.");
  return contexto;
}

interface TriagemProviderProps {
  children: ReactNode;
}

// Guarda as respostas só na memória do navegador: nada é salvo nem enviado sem a pessoa escolher.
export function TriagemProvider({ children }: TriagemProviderProps) {
  const [respostas, setRespostas] = useState<RespostasTriagem>(RESPOSTAS_INICIAIS);
  const [passo, setPasso] = useState(0);
  const [aberto, setAberto] = useState(false);
  const [jaAbriu, setJaAbriu] = useState(false);

  function atualizar(parcial: Partial<RespostasTriagem>) {
    setRespostas((atual) => ({ ...atual, ...parcial }));
  }

  function abrir(passoInicial?: number) {
    if (passoInicial !== undefined) setPasso(passoInicial);
    setJaAbriu(true);
    setAberto(true);
  }

  function reiniciar() {
    setRespostas(RESPOSTAS_INICIAIS);
    setPasso(0);
  }

  return (
    <TriagemContext.Provider
      value={{
        respostas,
        atualizar,
        passo,
        irPara: setPasso,
        aberto,
        abrir,
        fechar: () => setAberto(false),
        reiniciar,
      }}
    >
      {children}
      {jaAbriu && <TriagemDialog />}
    </TriagemContext.Provider>
  );
}
