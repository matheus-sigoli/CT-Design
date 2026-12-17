import Image from "next/image";
import { connection } from "next/server";
import { headers } from "next/headers";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { Construtor } from "@/components/Construtor";
import { Galeria } from "@/components/Galeria";
import { Lottie } from "@/components/Lottie";
import { Parceiros } from "@/components/Parceiros";
import { Revelar } from "@/components/Revelar";
import { WhatsAppIcone } from "@/components/Icones";
import { ORDEM_CICLO, PRODUTOS, TIPOS_ARTE, formatarPreco, type ProdutoId } from "@/data/catalogo";
import { CICLO, GALERIA, VIDEOS } from "@/data/vitrine";
import { SITE } from "@/data/site";
import { LINK_CONTATO, linkOrcamento, linkProduto } from "@/lib/whatsapp";

const preco = (id: ProdutoId) => formatarPreco(PRODUTOS[id].preco).replace(/,00$/, "");

function JsonLd({ nonce }: { nonce?: string }) {
  const dados = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.nome,
    founder: SITE.responsavel,
    url: SITE.url,
    image: `${SITE.url}/vitrine/ciclo-matchday.jpg`,
    telephone: `+${SITE.whatsapp}`,
    sameAs: [SITE.instagramUrl],
    areaServed: "BR",
    description: "Flyers esportivos, marketing digital e design gráfico.",
    makesOffer: Object.values(PRODUTOS).map((p) => ({
      "@type": "Offer",
      name: p.nome,
      price: p.preco.toFixed(2),
      priceCurrency: "BRL",
      description: p.inclui.join(", "),
    })),
  };
  // JSON.stringify com "<" escapado impede fechar a tag <script> por dentro.
  const json = JSON.stringify(dados).replace(/</g, "\\u003c");
  return <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: json }} />;
}

const DUVIDAS = [
  {
    p: "Como faço o pedido?",
    r: "Use o Monte sua arte ou escolha um plano. O WhatsApp abre com o pedido escrito, você envia e combina os detalhes direto com o Caio.",
  },
  {
    p: "Como é o pagamento?",
    r: "A forma de pagamento é combinada no WhatsApp, junto com o pedido. O site não recebe pagamentos nem pede dados de cartão.",
  },
  {
    p: "Em quanto tempo recebo a arte?",
    r: "O prazo é acertado no pedido, a partir da data do jogo. No Plano Completo os seus pedidos entram com prioridade.",
  },
  {
    p: "O que preciso mandar?",
    r: "O escudo, as cores e os nomes certos. Para escalação e destaque, a lista de jogadores e, se tiver, fotos. Tudo pelo próprio WhatsApp.",
  },
  {
    p: "Em que tamanho a arte chega?",
    r: "Arte de feed em 1080 × 1350 px (4:5). Story e vídeo em 1080 × 1920 px (9:16), o formato vertical do Instagram, do TikTok e do WhatsApp.",
  },
  {
    p: "Vocês atendem qual modalidade?",
    r: "Campo, futsal, society e várzea, de times amadores a clubes organizados.",
  },
  {
    p: "Como funcionam os planos mensais?",
    r: "O Básico tem 8 artes por mês e o Completo tem 24, mais artes especiais e vídeos. Início, renovação e cancelamento são combinados com o Caio antes de começar.",
  },
  {
    p: "O site guarda os meus dados?",
    r: "Não. O que você digita no Monte sua arte só vira o texto da mensagem do WhatsApp, montado no seu próprio navegador. Detalhes na política de privacidade.",
  },
];

export default async function Home() {
  // Renderização por requisição: necessária para o nonce da CSP (ver src/proxy.ts).
  await connection();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const galeria = GALERIA.map((item) => ({
    id: item.id,
    src: item.src,
    alt: item.alt,
    legenda: item.legenda,
    modalidade: item.modalidade,
    tipo: item.tipo,
    formato: item.formato,
  }));

  return (
    <>
      <JsonLd nonce={nonce} />
      <Revelar />
      <Cabecalho />
      <main id="conteudo">
        {/* ============ Hero ============ */}
        <section className="hero" aria-labelledby="titulo-hero">
          <div className="moldura hero-grade">
            <h1 id="titulo-hero" className="hero-titulo">
              Seu time no feed, todo jogo.
            </h1>
            <div className="hero-texto">
              <p className="apoio">
                A CT Design cria os flyers do seu clube: pré-jogo, escalação, resultado e destaque da partida. Você
                escolhe, manda os dados no WhatsApp e posta.
              </p>
              <div className="hero-acoes">
                <a className="botao botao-verde" href="#monte">
                  Montar minha arte
                </a>
                <a className="botao botao-contorno" href={LINK_CONTATO} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcone />
                  Chamar no WhatsApp
                </a>
              </div>
              <p className="hero-precos">
                <span>
                  Arte avulsa <b>{preco("avulso")}</b>
                </span>
                <span>
                  Pacote por jogo <b>{preco("pacote-jogo")}</b>
                </span>
                <span>
                  Planos a partir de <b>{preco("plano-basico")}/mês</b>
                </span>
              </p>
            </div>
            <div className="leque">
              {ORDEM_CICLO.map((t, i) => (
                <div className="leque-item" key={t}>
                  <Image
                    src={CICLO[t].src}
                    alt={CICLO[t].alt}
                    width={1080}
                    height={1350}
                    priority={i === 3}
                    loading="eager"
                    sizes="(max-width: 900px) 55vw, 26vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ O ciclo do jogo + vitrine ============ */}
        <section id="artes" className="secao secao-colada" aria-labelledby="titulo-artes">
          <div className="moldura">
            <div className="cabeca revelar">
              <h2 id="titulo-artes" className="titulo h2">
                Um jogo, quatro artes.
              </h2>
              <p className="apoio">
                Do anúncio ao melhor em campo, cada momento da partida vira um post. Peça só a arte que precisa ou leve
                as quatro no pacote por jogo.
              </p>
            </div>
            <ol className="ciclo">
              {ORDEM_CICLO.map((t) => (
                <li key={t} className="revelar">
                  <Image src={CICLO[t].src} alt={CICLO[t].alt} width={1080} height={1350} sizes="(max-width: 900px) 72vw, 25vw" />
                  <p className="ciclo-quando">{TIPOS_ARTE[t].quando}</p>
                  <h3 className="titulo h3">{TIPOS_ARTE[t].nome}</h3>
                  <p>{TIPOS_ARTE[t].descricao}</p>
                </li>
              ))}
            </ol>
            <Galeria itens={galeria} />
          </div>
        </section>

        {/* ============ Monte sua arte ============ */}
        <section id="monte" className="secao secao-colada" aria-labelledby="titulo-monte">
          <div className="moldura">
            <div className="cabeca revelar">
              <h2 id="titulo-monte" className="titulo h2">
                Monte sua arte.
              </h2>
              <p className="apoio">
                Preencha e veja a prévia mudar na hora. No fim, o WhatsApp abre com o pedido pronto para o Caio.
              </p>
            </div>
            <Construtor />
          </div>
        </section>

        {/* ============ Preços ============ */}
        <section id="precos" className="secao secao-cal" aria-labelledby="titulo-precos">
          <div className="moldura">
            <div className="cabeca revelar">
              <h2 id="titulo-precos" className="titulo h2">
                Preço fechado por arte.
              </h2>
              <p className="apoio">Sem orçamento demorado: o valor já está aqui. Você escolhe e pede.</p>
            </div>
            <div className="precos">
              {(["avulso", "pacote-jogo"] as const).map((id) => {
                const p = PRODUTOS[id];
                return (
                  <article key={id} className={`preco revelar ${id === "pacote-jogo" ? "preco-destaque" : ""}`}>
                    <h3 className="titulo h3">{p.nome}</h3>
                    <p className="preco-valor" aria-label={`${formatarPreco(p.preco)}`}>
                      <small>R$</small>
                      <span>{p.preco}</span>
                    </p>
                    <p className="preco-por">
                      {p.artes === 1 ? "por arte" : `${p.artes} artes, ${formatarPreco(p.preco / p.artes)} cada`}
                    </p>
                    <ul>
                      {p.inclui.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      className={`botao ${id === "pacote-jogo" ? "botao-verde" : "botao-preto"}`}
                      href={linkProduto(id)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcone />
                      {id === "avulso" ? "Pedir uma arte" : "Pedir o pacote"}
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ Planos ============ */}
        <section id="planos" className="secao secao-noturno" aria-labelledby="titulo-planos">
          <div className="moldura">
            <div className="cabeca revelar">
              <h2 id="titulo-planos" className="titulo h2">
                Um plano para a temporada.
              </h2>
              <p className="apoio">
                Para o clube que joga toda semana e quer o feed com cara de time grande, com a mesma identidade em todo
                post.
              </p>
            </div>
            <div className="planos">
              {(["plano-basico", "plano-completo"] as const).map((id) => {
                const p = PRODUTOS[id];
                return (
                  <article key={id} className={`plano revelar ${id === "plano-completo" ? "plano-completo" : ""}`}>
                    <h3 className="titulo h3">{p.nome}</h3>
                    <p className="plano-preco">
                      <b>{preco(id)}</b> por mês
                    </p>
                    <div className="mes" aria-hidden="true">
                      {Array.from({ length: 30 }, (_, i) => (
                        <span key={i} className={i < p.artes ? "on" : undefined} />
                      ))}
                    </div>
                    <p className="mes-legenda">
                      {p.artes} artes em um mês de 30 dias. {p.resumo}
                    </p>
                    <ul>
                      {p.inclui.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      className={`botao ${id === "plano-completo" ? "botao-preto" : "botao-verde"}`}
                      href={linkProduto(id)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcone />
                      Assinar o {p.nome}
                    </a>
                  </article>
                );
              })}
            </div>
            <p className="planos-rodape">
              Valores da tabela 2027. Início do plano, renovação e pagamento são combinados direto com o Caio no
              WhatsApp.
            </p>
          </div>
        </section>

        {/* ============ Parceiros ============ */}
        <Parceiros />

        {/* ============ Vídeos ============ */}
        <section className="secao" aria-labelledby="titulo-videos">
          <div className="moldura videos-grade">
            <div className="revelar">
              <h2 id="titulo-videos" className="titulo h2">
                Bastidores e lances em vídeo.
              </h2>
              <p className="apoio">
                No Plano Completo o clube também ganha vídeos verticais em 1080 × 1920 para Reels, TikTok e stories:
                aquecimento, vestiário e os melhores lances da rodada.
              </p>
              <div className="hero-acoes">
                <a className="botao botao-verde" href={linkProduto("plano-completo")} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcone />
                  Quero o Plano Completo
                </a>
              </div>
            </div>
            <ul className="videos">
              {VIDEOS.map((v) => (
                <li key={v.id} className="revelar">
                  <figure>
                    <div className="video">
                      {v.video ? (
                        <video src={v.video} poster={v.poster} muted loop playsInline controls preload="none" aria-label={v.legenda} />
                      ) : (
                        <Image src={v.poster} alt="" width={1080} height={1920} sizes="(max-width: 900px) 33vw, 18vw" />
                      )}
                    </div>
                    <figcaption>{v.legenda}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ Como funciona + outros serviços ============ */}
        <section id="como" className="secao secao-colada" aria-labelledby="titulo-como">
          <div className="moldura">
            <div className="cabeca revelar">
              <h2 id="titulo-como" className="titulo h2">
                Do pedido ao post em três passos.
              </h2>
            </div>
            <ol className="passos">
              <li className="revelar">
                <h3 className="titulo h3">Escolha a arte ou o plano</h3>
                <p>Avulsa, pacote por jogo ou plano mensal. O preço já está na página.</p>
              </li>
              <li className="revelar">
                <h3 className="titulo h3">Mande os dados no WhatsApp</h3>
                <p>A mensagem chega pronta. Você completa com o escudo, os nomes e as fotos.</p>
              </li>
              <li className="revelar">
                <h3 className="titulo h3">Receba e poste</h3>
                <p>A arte chega no tamanho certo: feed em 1080 × 1350 ou story em 1080 × 1920, no prazo combinado.</p>
              </li>
            </ol>

            <div className="servicos revelar" aria-labelledby="titulo-servicos">
              <div>
                <h2 id="titulo-servicos" className="titulo h2">
                  Além do flyer.
                </h2>
                <p className="apoio">
                  A CT Design também cuida da comunicação do clube ou da sua marca. Orçamento sob medida pelo WhatsApp.
                </p>
                <a className="botao botao-verde" href={linkOrcamento("marketing digital e design gráfico")} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcone />
                  Pedir orçamento
                </a>
              </div>
              <ul className="servicos-lista">
                <li>
                  <h3 className="titulo h3">Marketing digital</h3>
                  <p>Planejamento de conteúdo, calendário de posts e gestão das redes sociais do clube.</p>
                </li>
                <li>
                  <h3 className="titulo h3">Design gráfico</h3>
                  <p>Escudo, identidade visual, uniformes, banners e materiais impressos.</p>
                </li>
                <li>
                  <h3 className="titulo h3">Artes especiais</h3>
                  <p>Apresentação de reforço, aniversário de atleta, campanha de sócio e datas do clube.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ Dúvidas ============ */}
        <section id="duvidas" className="secao secao-cal" aria-labelledby="titulo-duvidas">
          <div className="moldura duvidas-grade">
            <div className="revelar">
              <h2 id="titulo-duvidas" className="titulo h2">
                Dúvidas antes de pedir.
              </h2>
              <p className="apoio">
                Não achou a sua? Pergunte no{" "}
                <a className="link" href={LINK_CONTATO} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                .
              </p>
            </div>
            <div className="duvidas">
              {DUVIDAS.map((d, i) => (
                <details key={d.p} className="duvida" open={i === 0}>
                  <summary>{d.p}</summary>
                  <p className="duvida-texto">{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ Chamada final ============ */}
        <section className="final" aria-labelledby="titulo-final">
          <div className="moldura final-grade">
            <div>
              <Lottie src="/lottie/ct-monograma.json" className="lottie-ct" cor={[0, 0, 0, 1]} />
              <h2 id="titulo-final" className="titulo">
                Seu próximo jogo merece post.
              </h2>
            </div>
            <div>
              <p className="apoio">Fale com o Caio, mande os dados do jogo e receba a arte do seu time.</p>
              <a className="botao botao-preto" href={LINK_CONTATO} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcone />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Rodape />
    </>
  );
}
