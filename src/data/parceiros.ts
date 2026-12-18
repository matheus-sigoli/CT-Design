import type { Formato } from "@/data/catalogo";

/**
 * Principais clientes da CT Design, na ordem em que aparecem no site.
 * Dados tirados dos perfis públicos no Instagram (dez/2026).
 *
 * ARTES: coloque as artes feitas pelo Caio em public/parceiros/<id>/
 * (feed 1080×1350, story 1080×1920) e liste em `artes`.
 * Sem artes, o painel mostra o escudo do cliente no lugar.
 */
export interface ArteParceiro {
  src: string;
  alt: string;
  formato: Formato;
  largura: number;
  altura: number;
}

export interface Parceiro {
  id: string;
  nome: string;
  tipo: string;
  chamada: string;
  texto: string;
  fatos: string[];
  instagram: string;
  site?: string;
  logo: { src: string; largura: number; altura: number };
  tema: "barcelapa" | "caab" | "inferno" | "ggcup";
  artes: ArteParceiro[];
}

const feed = (src: string, alt: string, altura: number): ArteParceiro => ({
  src,
  alt,
  formato: "feed",
  largura: 1080,
  altura,
});

export const PARCEIROS: Parceiro[] = [
  {
    id: "barcelapa",
    nome: "Barcelapa FC",
    tipo: "Clube",
    chamada: "Campeão da 3ª Divisão de Osasco e classificado para a 2ª.",
    texto:
      "Clube de Osasco da camisa listrada em preto e branco e do lema “União e luta”. As artes da CT Design acompanham o Barcelapa no feed, do anúncio do jogo à comemoração do acesso.",
    fatos: ["Campeão da 3ª Divisão de Osasco", "União e luta", "Osasco, SP"],
    instagram: "barcelapa",
    site: "https://barcelapa.com.br",
    logo: { src: "/parceiros/barcelapa/logo.webp", largura: 321, altura: 480 },
    tema: "barcelapa",
    artes: [
      feed("/parceiros/barcelapa/flyer-1.jpg", "Arte do Barcelapa classificado para a 2ª Divisão de Osasco", 1349),
      feed("/parceiros/barcelapa/flyer-2.jpg", "Arte de pré-jogo da semifinal da 3ª Divisão de Osasco, 1º de novembro", 1287),
      feed("/parceiros/barcelapa/flyer-3.jpg", "Arte de resultado do Barcelapa: vitória por 3 a 0", 1350),
    ],
  },
  {
    id: "caab",
    nome: "CAAB FC",
    tipo: "Clube",
    chamada: "Clube Atlético Alante Butantã.",
    texto:
      "O time do Butantã, na Zona Oeste de São Paulo, com o lobo vermelho no escudo. Escalações, jogos e elenco do CAAB chegam ao feed com a identidade da CT Design.",
    fatos: ["Clube Atlético Alante Butantã", "Butantã, São Paulo"],
    instagram: "caab_fc",
    logo: { src: "/parceiros/caab/logo.webp", largura: 480, altura: 469 },
    tema: "caab",
    artes: [],
  },
  {
    id: "inferno-vermelho",
    nome: "Inferno Vermelho",
    tipo: "Atlética universitária",
    chamada: "Futebol e futsal masculino da Cásper Líbero.",
    texto:
      "A equipe da Faculdade Cásper Líbero, de uma paixão que ultrapassa as quatro linhas. Na campanha do NDU, cada fase do mata-mata ganhou a sua arte: oitavas, quartas e o “Hoje tem Cásper”.",
    fatos: ["Faculdade Cásper Líbero", "Futebol e futsal", "#SeFalaNoOlhar"],
    instagram: "inferno.vermelho",
    logo: { src: "/parceiros/inferno-vermelho/logo.webp", largura: 480, altura: 472 },
    tema: "inferno",
    artes: [
      feed("/parceiros/inferno-vermelho/flyer-1.jpg", "Arte das quartas de final do NDU do Inferno Vermelho, 14 de novembro às 19h30", 1339),
      feed("/parceiros/inferno-vermelho/flyer-2.jpg", "Arte “Hoje tem Cásper” com o elenco do Inferno Vermelho para as quartas de final", 1455),
      feed("/parceiros/inferno-vermelho/flyer-3.jpg", "Arte das oitavas de final do Inferno Vermelho", 1375),
    ],
  },
  {
    id: "ggcup",
    nome: "GG Cup 2026",
    tipo: "Campeonato",
    chamada: "Parceria oficial de design da 3ª edição.",
    texto:
      "Campeonato de identidade preta e dourada. A CT Design assina as artes da competição: classificados, chaveamento, a chamada da final e a premiação.",
    fatos: ["3ª edição, temporada 2026", "Final: Posentados FC x Jaguaré FC", "Premiação de R$ 3.000"],
    instagram: "ggcup_2026",
    logo: { src: "/parceiros/ggcup/logo.webp", largura: 381, altura: 480 },
    tema: "ggcup",
    artes: [
      feed("/parceiros/ggcup/flyer-1.jpg", "Arte da final da GG Cup 2026: Posentados FC x Jaguaré FC, 17 de outubro às 17h30", 1341),
      feed("/parceiros/ggcup/flyer-2.jpg", "Arte dos classificados para as quartas de final da GG Cup", 1353),
      feed("/parceiros/ggcup/flyer-3.jpg", "Arte do chaveamento da semifinal da GG Cup 2026", 1347),
    ],
  },
];
