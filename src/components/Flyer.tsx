import type { CSSProperties } from "react";
import type { Formato, TipoArte } from "@/data/catalogo";

export interface FlyerProps {
  tipo: TipoArte;
  formato?: Formato;
  time: string;
  adversario: string;
  modalidade: string;
  data: string; // texto já formatado, ex.: "SÁB 14/03 · 16h"
  local?: string;
  placarCasa?: string;
  placarFora?: string;
  destaqueNome?: string;
  destaqueNumero?: string;
  escalacao?: { n: string; nome: string }[];
  cor?: string;
  corTinta?: string;
  corAdversario?: string;
  className?: string;
}

function iniciais(nome: string) {
  const partes = nome
    .replace(/\b(FC|EC|SC|AC|CA|de|da|do|dos|das)\b/gi, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (partes.length === 0) return "?";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[1][0]).toUpperCase();
}

function Escudo({ nome, cor, tinta }: { nome: string; cor: string; tinta: string }) {
  return (
    <svg viewBox="0 0 100 116" className="flyer-escudo" aria-hidden="true">
      <path d="M50 2 96 16v38c0 30-20 50-46 60C24 104 4 84 4 54V16Z" fill={cor} stroke={tinta} strokeWidth="6" />
      <text x="50" y="70" textAnchor="middle" fill={tinta} fontSize="40" fontWeight="900" fontFamily="inherit">
        {iniciais(nome)}
      </text>
    </svg>
  );
}

const TITULO: Record<TipoArte, string> = {
  matchday: "Matchday",
  escalacao: "Escalação",
  resultado: "Fim de jogo",
  destaque: "Destaque",
};

const ESCALACAO_PADRAO = [
  { n: "1", nome: "Goleiro" },
  { n: "2", nome: "Lateral" },
  { n: "4", nome: "Zagueiro" },
  { n: "3", nome: "Zagueiro" },
  { n: "6", nome: "Lateral" },
  { n: "5", nome: "Volante" },
  { n: "8", nome: "Meia" },
  { n: "10", nome: "Meia" },
  { n: "7", nome: "Ponta" },
  { n: "11", nome: "Ponta" },
  { n: "9", nome: "Centroavante" },
];

/**
 * Um flyer no estilo CT: feed em 4:5 (1080×1350) ou story em 9:16 (1080×1920). Todas as medidas usam cqw,
 * então o mesmo desenho serve para a prévia ao vivo e para os placeholders.
 */
export function Flyer({
  tipo,
  formato = "feed",
  time,
  adversario,
  modalidade,
  data,
  local,
  placarCasa = "",
  placarFora = "",
  destaqueNome = "",
  destaqueNumero = "10",
  escalacao,
  cor = "#0B7A3B",
  corTinta = "#FFFFFF",
  corAdversario = "#1A1A1A",
  className = "",
}: FlyerProps) {
  const casa = time || "Seu time";
  const fora = adversario || "Adversário";
  const style = { "--f-cor": cor, "--f-tinta": corTinta } as CSSProperties;
  const lista = (escalacao ?? ESCALACAO_PADRAO).slice(0, modalidade === "Futsal" ? 5 : 11);
  const rotulo = formato === "story" ? "story" : "post";

  return (
    <div className={`flyer flyer--${tipo} flyer--${formato} ${className}`} style={style} role="img" aria-label={`Arte de ${TITULO[tipo].toLowerCase()} de ${casa}, formato ${rotulo}`}>
      <div className="flyer-campo" aria-hidden="true">
        <span className="flyer-circulo" />
        <span className="flyer-meio" />
      </div>

      <div className="flyer-topo">
        <span>{modalidade}</span>
        <span>{data}</span>
      </div>

      <p className="flyer-titulo">{TITULO[tipo]}</p>

      {tipo === "matchday" && (
        <div className="flyer-confronto">
          <div className="flyer-time">
            <Escudo nome={casa} cor={cor} tinta={corTinta} />
            <span>{casa}</span>
          </div>
          <span className="flyer-x">x</span>
          <div className="flyer-time">
            <Escudo nome={fora} cor={corAdversario} tinta="#FFFFFF" />
            <span>{fora}</span>
          </div>
          {local ? <p className="flyer-local">{local}</p> : null}
        </div>
      )}

      {tipo === "escalacao" && (
        <ol className="flyer-lista">
          {lista.map((j, i) => (
            <li key={`${j.n}-${i}`}>
              <b>{j.n}</b>
              <span>{j.nome}</span>
            </li>
          ))}
          <li className="flyer-lista-vs">contra {fora}</li>
        </ol>
      )}

      {tipo === "resultado" && (
        <div className="flyer-placar">
          <div>
            <span className="flyer-gols">{placarCasa || "0"}</span>
            <span className="flyer-nome">{casa}</span>
          </div>
          <span className="flyer-x">x</span>
          <div>
            <span className="flyer-gols">{placarFora || "0"}</span>
            <span className="flyer-nome">{fora}</span>
          </div>
        </div>
      )}

      {tipo === "destaque" && (
        <div className="flyer-destaque">
          <span className="flyer-numero">{destaqueNumero || "10"}</span>
          <span className="flyer-craque">{destaqueNome || "Nome do craque"}</span>
          <span className="flyer-contra">contra {fora}</span>
        </div>
      )}

      <div className="flyer-base">
        <span>{casa}</span>
        <span className="flyer-assinatura" aria-hidden="true">CT</span>
      </div>
    </div>
  );
}
