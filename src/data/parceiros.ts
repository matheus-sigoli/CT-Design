import type { Formato } from "@/data/catalogo";

/**
 * Clubes e campeonatos parceiros da CT Design.
 * Dados tirados dos perfis públicos no Instagram (dez/2026).
 *
 * ARTES: coloque as artes que o Caio fez para cada parceiro em
 * public/parceiros/<id>/ (feed 1080×1350, story 1080×1920) e liste aqui.
 * Sem artes, a seção mostra só o painel do parceiro.
 */
export interface ArteParceiro {
  src: string;
  alt: string;
  formato: Formato;
}

export interface Parceiro {
  id: string;
  nome: string;
  tipo: "Clube" | "Campeonato";
  chamada: string;
  texto: string;
  fatos: string[];
  instagram: string;
  site?: string;
  tema: "barcelapa" | "ggcup";
  artes: ArteParceiro[];
}

export const PARCEIROS: Parceiro[] = [
  {
    id: "barcelapa",
    nome: "Barcelapa FC",
    tipo: "Clube",
    chamada: "Campeão da 3ª Divisão de Osasco.",
    texto:
      "Clube de Osasco da camisa listrada em preto e branco e do lema “União e luta”. As artes da CT Design acompanham o Barcelapa no feed, do anúncio do jogo à comemoração do título.",
    fatos: ["Campeão da 3ª Divisão de Osasco", "União e luta", "Osasco, SP"],
    instagram: "barcelapa",
    site: "https://barcelapa.com.br",
    tema: "barcelapa",
    artes: [],
  },
  {
    id: "ggcup",
    nome: "GG Cup 2026",
    tipo: "Campeonato",
    chamada: "Parceria oficial de design da 3ª edição.",
    texto:
      "Campeonato de identidade preta e dourada. A CT Design fecha parceria com a GG Cup e assina as artes da competição: anúncios, confrontos, a chamada da final e a premiação.",
    fatos: ["3ª edição, temporada 2026", "Final: Posentados FC x Jaguaré FC", "Premiação de R$ 3.000"],
    instagram: "ggcup_2026",
    tema: "ggcup",
    artes: [],
  },
];
