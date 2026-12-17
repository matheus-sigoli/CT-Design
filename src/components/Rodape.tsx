import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { SITE } from "@/data/site";
import { LINK_CONTATO } from "@/lib/whatsapp";

export function Rodape() {
  const ano = 2026;
  return (
    <footer className="rodape">
      <div className="moldura">
        <div className="rodape-colunas">
          <div>
            <p className="apoio rodape-apoio">
              Flyers esportivos, marketing digital e design gráfico por {SITE.responsavel}.
            </p>
          </div>
          <div>
            <h2>Site</h2>
            <ul>
              <li><Link href="/#artes">Artes</Link></li>
              <li><Link href="/#precos">Preços</Link></li>
              <li><Link href="/#planos">Planos</Link></li>
              <li><Link href="/#parceiros">Parceiros</Link></li>
              <li><Link href="/#duvidas">Dúvidas</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contato</h2>
            <ul>
              <li>
                <a href={LINK_CONTATO} target="_blank" rel="noopener noreferrer">
                  WhatsApp {SITE.whatsappExibicao}
                </a>
              </li>
              <li>
                <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram @{SITE.instagram}
                </a>
              </li>
              <li><Link href="/privacidade">Política de privacidade</Link></li>
              <li><Link href="/termos">Termos de uso</Link></li>
            </ul>
          </div>
        </div>

        <p className="rodape-nome" aria-hidden="true">
          <LogoMark />
          CT Design
        </p>

        <div className="rodape-base">
          <p>
            © {ano} {SITE.nome} ({SITE.responsavel}). Todos os direitos reservados.
          </p>
          <p className="assinatura-dev">
            Feito por <b>DEV.SIGOLI</b>
          </p>
        </div>
      </div>
    </footer>
  );
}
