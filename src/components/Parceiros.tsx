import Image from "next/image";
import { PARCEIROS } from "@/data/parceiros";
import { WhatsAppIcone } from "@/components/Icones";
import { linkOrcamento } from "@/lib/whatsapp";

export function Parceiros() {
  return (
    <section id="parceiros" className="secao parceiros" aria-labelledby="titulo-parceiros">
      <div className="moldura">
        <div className="cabeca revelar">
          <h2 id="titulo-parceiros" className="titulo h2">
            Quem joga com a CT.
          </h2>
          <p className="apoio">
            Clubes e campeonatos que levam a identidade da CT Design para o feed toda rodada.
          </p>
        </div>

        <div className="parceiros-lista">
          {PARCEIROS.map((p) => (
            <article key={p.id} className={`parceiro parceiro--${p.tema} revelar`} aria-labelledby={`parceiro-${p.id}`}>
              <div className="parceiro-campo" aria-hidden="true" />
              <div className="parceiro-texto">
                <p className="parceiro-tipo">{p.tipo}</p>
                <h3 id={`parceiro-${p.id}`} className="titulo parceiro-nome">
                  {p.nome}
                </h3>
                <p className="parceiro-chamada">{p.chamada}</p>
                <p className="parceiro-sobre">{p.texto}</p>
                <ul className="parceiro-fatos">
                  {p.fatos.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="parceiro-links">
                  <a className="link" href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noopener noreferrer">
                    Instagram @{p.instagram}
                  </a>
                  {p.site ? (
                    <a className="link" href={p.site} target="_blank" rel="noopener noreferrer">
                      {p.site.replace(/^https?:\/\//, "")}
                    </a>
                  ) : null}
                </p>
              </div>
              {p.artes.length > 0 ? (
                <ul className="parceiro-artes">
                  {p.artes.map((a) => (
                    <li key={a.src} className={a.formato === "story" ? "is-story" : undefined}>
                      <Image
                        src={a.src}
                        alt={a.alt}
                        width={1080}
                        height={a.formato === "story" ? 1920 : 1350}
                        sizes="(max-width: 900px) 45vw, 22vw"
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <div className="parceiros-chamada revelar">
          <p className="apoio">Tem um campeonato ou um clube? A CT monta o pacote de artes da temporada inteira.</p>
          <a className="botao botao-verde" href={linkOrcamento("artes para o meu campeonato ou clube")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcone />
            Pedir orçamento de parceria
          </a>
        </div>
      </div>
    </section>
  );
}
