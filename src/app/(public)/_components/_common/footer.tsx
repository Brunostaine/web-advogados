import Link from "next/link";
import { Container } from "@/components/shared/container";
import { RODAPE } from "@/config/conteudo";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-cream">
      <Container className="flex flex-col gap-5 py-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <Link href="/politica-de-privacidade" className="inline-flex min-h-11 items-center underline">
              {RODAPE.linkPrivacidade}
            </Link>
          </li>
        </ul>
        <p className="max-w-[900px] text-[13px] leading-[1.45] text-mist">{RODAPE.aviso}</p>
        <p className="text-[13px] leading-[1.45] text-mist">
          © {siteConfig.year} {siteConfig.name}.
          {siteConfig.isDemo ? ` ${RODAPE.demonstracao}` : ""}
        </p>
      </Container>
    </footer>
  );
}
