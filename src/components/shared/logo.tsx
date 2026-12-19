import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold-500 font-serif text-[17px] font-semibold text-gold-300"
      >
        {siteConfig.monogram}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-sm leading-none font-bold tracking-[0.12em] text-cream uppercase">
          Veritas &amp; Aurum
        </span>
        <span className="text-[10px] leading-none tracking-[0.3em] text-mist uppercase">
          Advogados
        </span>
      </span>
    </span>
  );
}
