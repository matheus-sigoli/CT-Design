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
            Os principais clientes da CT Design: dois clubes, uma atlética universitária e um campeonato.
          </p>
        </div>

        <nav className="parceiros-escudos revelar" aria-label="Clientes da CT Design">
          {PARCEIROS.map((p) => (
            <a key={p.id} href={`#cliente-${p.id}`} className="parceiros-escudo">
              <Image src={p.logo.src} alt="" width={p.logo.largura} height={p.logo.altura} sizes="96px" />
              <span>{p.nome}</span>
            </a>
          ))}
        </nav>

        <div className="parceiros-lista">
          {PARCEIROS.map((p) => (
            <article
              key={p.id}
              id={`cliente-${p.id}`}
              className={`parceiro parceiro--${p.tema} revelar`}
              aria-labelledby={`parceiro-${p.id}`}
            >
              <div className="parceiro-texto">
                <Image
                  className="parceiro-logo"
                  src={p.logo.src}
                  alt={`Escudo do ${p.nome}`}
                  width={p.logo.largura}
                  height={p.logo.altura}
                  sizes="120px"
                />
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
                  <a
                    className="botao parceiro-insta"
                    href={`https://www.instagram.com/${p.instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver @{p.instagram} no Instagram
                  </a>
                  {p.site ? (
                    <a className="link" href={p.site} target="_blank" rel="noopener noreferrer">
                      {p.site.replace(/^https?:\/\//, "")}
                    </a>
                  ) : null}
                </p>
              </div>

              {p.artes.length > 0 ? (
                <ul className="parceiro-artes" aria-label={`Artes feitas para o ${p.nome}`}>
                  {p.artes.map((a) => (
                    <li key={a.src}>
                      <Image
                        src={a.src}
                        alt={a.alt}
                        width={a.largura}
                        height={a.altura}
                        sizes="(max-width: 900px) 70vw, 18vw"
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="parceiro-vazio" aria-hidden="true">
                  <Image src={p.logo.src} alt="" width={p.logo.largura} height={p.logo.altura} sizes="40vw" />
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="parceiros-chamada revelar">
          <p className="apoio">Tem um clube, uma atlética ou um campeonato? A CT monta as artes da temporada inteira.</p>
          <a
            className="botao botao-verde"
            href={linkOrcamento("artes para o meu clube, atlética ou campeonato")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcone />
            Pedir orçamento de parceria
          </a>
        </div>
      </div>
    </section>
  );
}
