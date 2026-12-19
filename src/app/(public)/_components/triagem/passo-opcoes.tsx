"use client";

import { cn } from "@/lib/utils";

interface Opcao {
  id: string;
  rotulo: string;
}

interface PassoOpcoesProps {
  name: string;
  opcoes: Opcao[];
  valor: string | null;
  onChange: (id: string) => void;
  hasError?: boolean;
  describedBy?: string;
}

// Lista de opções (rádios nativos, visual do protótipo). Usada na seção e no diálogo.
export function PassoOpcoes({ name, opcoes, valor, onChange, hasError, describedBy }: PassoOpcoesProps) {
  return (
    <div className="flex flex-col gap-2.5" role="radiogroup" aria-describedby={describedBy}>
      {opcoes.map((opcao) => (
        <label
          key={opcao.id}
          className={cn(
            "flex min-h-14 cursor-pointer items-center gap-3.5 rounded-sm border border-rule-light bg-white px-[18px] py-4 text-[17px] font-medium has-checked:border-gold-800 has-checked:bg-gold-50 has-checked:ring-1 has-checked:ring-gold-800",
            hasError && "border-danger",
          )}
        >
          <input
            type="radio"
            name={name}
            value={opcao.id}
            checked={valor === opcao.id}
            onChange={() => onChange(opcao.id)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 border-gold-800 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-navy-900 peer-checked:[&>span]:scale-100"
          >
            <span className="size-2.5 scale-0 rounded-full bg-gold-800 transition-transform" />
          </span>
          {opcao.rotulo}
        </label>
      ))}
    </div>
  );
}
