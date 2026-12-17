import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcone } from "@/components/Icones";
import { LINK_CONTATO } from "@/lib/whatsapp";

const LINKS = [
  { href: "/#artes", rotulo: "Artes" },
  { href: "/#monte", rotulo: "Monte sua arte" },
  { href: "/#precos", rotulo: "Preços" },
  { href: "/#planos", rotulo: "Planos" },
  { href: "/#parceiros", rotulo: "Parceiros" },
  { href: "/#duvidas", rotulo: "Dúvidas" },
];

export function Cabecalho() {
  return (
    <header className="cabecalho">
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="moldura cabecalho-barra">
        <Link href="/" className="marca" aria-label="CT Design, página inicial">
          <LogoMark />
          CT Design
        </Link>
        <nav className="navegacao" aria-label="Seções">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.rotulo}
            </Link>
          ))}
        </nav>
        <a className="botao botao-verde" href={LINK_CONTATO} target="_blank" rel="noopener noreferrer" aria-label="Pedir no WhatsApp">
          <WhatsAppIcone />
          <span>Pedir no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
