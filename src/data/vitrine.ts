import type { FlyerProps } from "@/components/Flyer";
import type { Formato, Modalidade, TipoArte } from "@/data/catalogo";

/**
 * Vitrine de artes. Por enquanto, todas as imagens são PLACEHOLDERS com times
 * fictícios (gerados por scripts/gerar-vitrine.mjs). Para usar as artes reais do
 * Caio: coloque os arquivos em public/vitrine/ (feed 1080×1350, story 1080×1920; JPG ou WebP) e
 * troque `src` e `alt` aqui. O campo `props` só serve para gerar os placeholders.
 */
export interface ItemVitrine {
  id: string;
  src: string;
  alt: string;
  legenda: string;
  modalidade: Modalidade;
  tipo: TipoArte;
  formato?: Formato;
  props: FlyerProps;
}

const AURORA = { time: "Aurora FC", cor: "#0B7A3B", corTinta: "#FFFFFF" };
const JOGO_AURORA = {
  ...AURORA,
  adversario: "EC Mirante",
  corAdversario: "#7A1022",
  modalidade: "Campo",
  data: "SÁB 14/03 · 16h",
  local: "Estádio Municipal do Jardim Aurora",
};

export const CICLO: Record<TipoArte, ItemVitrine> = {
  matchday: {
    id: "ciclo-matchday",
    src: "/vitrine/ciclo-matchday.jpg",
    alt: "Arte de pré-jogo: Aurora FC contra EC Mirante, sábado 14/03 às 16h",
    legenda: "Aurora FC x EC Mirante",
    modalidade: "Campo",
    tipo: "matchday",
    props: { tipo: "matchday", ...JOGO_AURORA },
  },
  escalacao: {
    id: "ciclo-escalacao",
    src: "/vitrine/ciclo-escalacao.jpg",
    alt: "Arte de escalação do Aurora FC com os onze titulares",
    legenda: "Escalação do Aurora FC",
    modalidade: "Campo",
    tipo: "escalacao",
    props: {
      tipo: "escalacao",
      ...JOGO_AURORA,
      escalacao: [
        { n: "1", nome: "Renan" },
        { n: "2", nome: "Jefinho" },
        { n: "4", nome: "Bruno M." },
        { n: "3", nome: "Kauã" },
        { n: "6", nome: "Lelo" },
        { n: "5", nome: "Tiago" },
        { n: "8", nome: "Duda" },
        { n: "10", nome: "Pedrinho" },
        { n: "7", nome: "Vini S." },
        { n: "11", nome: "Gabriel" },
        { n: "9", nome: "Rafa" },
      ],
    },
  },
  resultado: {
    id: "ciclo-resultado",
    src: "/vitrine/ciclo-resultado.jpg",
    alt: "Arte de resultado: Aurora FC 3 x 1 EC Mirante",
    legenda: "Aurora FC 3 x 1 EC Mirante",
    modalidade: "Campo",
    tipo: "resultado",
    props: { tipo: "resultado", ...JOGO_AURORA, placarCasa: "3", placarFora: "1" },
  },
  destaque: {
    id: "ciclo-destaque",
    src: "/vitrine/ciclo-destaque.jpg",
    alt: "Arte de destaque da partida: Pedrinho, camisa 10 do Aurora FC",
    legenda: "Destaque: Pedrinho, camisa 10",
    modalidade: "Campo",
    tipo: "destaque",
    props: { tipo: "destaque", ...JOGO_AURORA, destaqueNome: "Pedrinho, 2 gols", destaqueNumero: "10" },
  },
};

export const GALERIA: ItemVitrine[] = [
  {
    id: "g-tropa-matchday",
    src: "/vitrine/tropa-do-ipe-matchday.jpg",
    alt: "Arte de pré-jogo de futsal: Tropa do Ipê contra Leões do Caminho",
    legenda: "Futsal · pré-jogo",
    modalidade: "Futsal",
    tipo: "matchday",
    props: {
      tipo: "matchday",
      time: "Tropa do Ipê",
      adversario: "Leões do Caminho",
      modalidade: "Futsal",
      data: "QUI 19/03 · 20h30",
      local: "Ginásio da Vila Ipê",
      cor: "#F2C400",
      corTinta: "#000000",
      corAdversario: "#1D3FBF",
    },
  },
  {
    id: "g-uniao-resultado",
    src: "/vitrine/uniao-jacaranda-resultado.jpg",
    alt: "Arte de resultado de society: União Jacarandá 5 x 4 Real Serrinha",
    legenda: "Society · resultado",
    modalidade: "Society",
    tipo: "resultado",
    props: {
      tipo: "resultado",
      time: "União Jacarandá",
      adversario: "Real Serrinha",
      modalidade: "Society",
      data: "DOM 22/03",
      placarCasa: "5",
      placarFora: "4",
      cor: "#5B2A86",
      corTinta: "#FFFFFF",
    },
  },
  {
    id: "g-varzea-destaque",
    src: "/vitrine/unidos-da-ponte-destaque.jpg",
    alt: "Arte de destaque de várzea: Marcão, camisa 9 do Unidos da Ponte",
    legenda: "Várzea · destaque",
    modalidade: "Várzea",
    tipo: "destaque",
    props: {
      tipo: "destaque",
      time: "Unidos da Ponte",
      adversario: "Vila Rubi",
      modalidade: "Várzea",
      data: "DOM 15/03",
      destaqueNome: "Marcão, hat-trick",
      destaqueNumero: "9",
      cor: "#C8102E",
      corTinta: "#FFFFFF",
    },
  },
  {
    id: "g-mirante-escalacao",
    src: "/vitrine/ec-mirante-escalacao.jpg",
    alt: "Arte de escalação de campo do EC Mirante",
    legenda: "Campo · escalação",
    modalidade: "Campo",
    tipo: "escalacao",
    props: {
      tipo: "escalacao",
      time: "EC Mirante",
      adversario: "Aurora FC",
      modalidade: "Campo",
      data: "SÁB 14/03 · 16h",
      cor: "#7A1022",
      corTinta: "#FFFFFF",
      escalacao: [
        { n: "12", nome: "Diego" },
        { n: "2", nome: "Matheus" },
        { n: "3", nome: "Caíque" },
        { n: "4", nome: "Igor" },
        { n: "6", nome: "Wesley" },
        { n: "5", nome: "Nando" },
        { n: "8", nome: "Luan" },
        { n: "10", nome: "Biel" },
        { n: "7", nome: "Juninho" },
        { n: "11", nome: "Edu" },
        { n: "9", nome: "Paulão" },
      ],
    },
  },
  {
    id: "g-leoes-resultado",
    src: "/vitrine/leoes-do-caminho-resultado.jpg",
    alt: "Arte de resultado de futsal: Leões do Caminho 2 x 2 Tropa do Ipê",
    legenda: "Futsal · resultado",
    modalidade: "Futsal",
    tipo: "resultado",
    props: {
      tipo: "resultado",
      time: "Leões do Caminho",
      adversario: "Tropa do Ipê",
      modalidade: "Futsal",
      data: "QUI 19/03",
      placarCasa: "2",
      placarFora: "2",
      cor: "#1D3FBF",
      corTinta: "#FFFFFF",
    },
  },
  {
    id: "g-serrinha-matchday",
    src: "/vitrine/real-serrinha-matchday.jpg",
    alt: "Arte de pré-jogo de society: Real Serrinha contra União Jacarandá",
    legenda: "Society · pré-jogo",
    modalidade: "Society",
    tipo: "matchday",
    props: {
      tipo: "matchday",
      time: "Real Serrinha",
      adversario: "União Jacarandá",
      modalidade: "Society",
      data: "DOM 22/03 · 10h",
      local: "Arena Serrinha, quadra 2",
      cor: "#F1F1EC",
      corTinta: "#000000",
      corAdversario: "#5B2A86",
    },
  },
  {
    id: "g-ponte-matchday",
    src: "/vitrine/unidos-da-ponte-matchday.jpg",
    alt: "Arte de pré-jogo de várzea: Unidos da Ponte contra Vila Rubi",
    legenda: "Várzea · pré-jogo",
    modalidade: "Várzea",
    tipo: "matchday",
    props: {
      tipo: "matchday",
      time: "Unidos da Ponte",
      adversario: "Vila Rubi",
      modalidade: "Várzea",
      data: "DOM 15/03 · 9h",
      local: "Campo do Terrão",
      cor: "#111111",
      corTinta: "#FFFFFF",
      corAdversario: "#C8102E",
    },
  },
  {
    id: "g-ipe-destaque",
    src: "/vitrine/tropa-do-ipe-destaque.jpg",
    alt: "Arte de destaque de futsal: Lipe, camisa 7 da Tropa do Ipê",
    legenda: "Futsal · destaque",
    modalidade: "Futsal",
    tipo: "destaque",
    props: {
      tipo: "destaque",
      time: "Tropa do Ipê",
      adversario: "Leões do Caminho",
      modalidade: "Futsal",
      data: "QUI 19/03",
      destaqueNome: "Lipe, golaço de voleio",
      destaqueNumero: "7",
      cor: "#F2C400",
      corTinta: "#000000",
    },
  },
  {
    id: "s-aurora-matchday",
    src: "/vitrine/story-aurora-matchday.jpg",
    alt: "Story de pré-jogo: Aurora FC contra EC Mirante",
    legenda: "Story · pré-jogo",
    modalidade: "Campo",
    tipo: "matchday",
    formato: "story",
    props: { tipo: "matchday", formato: "story", ...JOGO_AURORA },
  },
  {
    id: "s-leoes-resultado",
    src: "/vitrine/story-leoes-resultado.jpg",
    alt: "Story de resultado de futsal: Leões do Caminho 2 x 2 Tropa do Ipê",
    legenda: "Story · resultado",
    modalidade: "Futsal",
    tipo: "resultado",
    formato: "story",
    props: {
      tipo: "resultado",
      formato: "story",
      time: "Leões do Caminho",
      adversario: "Tropa do Ipê",
      modalidade: "Futsal",
      data: "QUI 19/03",
      placarCasa: "2",
      placarFora: "2",
      cor: "#1D3FBF",
      corTinta: "#FFFFFF",
    },
  },
  {
    id: "s-ponte-destaque",
    src: "/vitrine/story-ponte-destaque.jpg",
    alt: "Story de destaque de várzea: Marcão, camisa 9 do Unidos da Ponte",
    legenda: "Story · destaque",
    modalidade: "Várzea",
    tipo: "destaque",
    formato: "story",
    props: {
      tipo: "destaque",
      formato: "story",
      time: "Unidos da Ponte",
      adversario: "Vila Rubi",
      modalidade: "Várzea",
      data: "DOM 15/03",
      destaqueNome: "Marcão, hat-trick",
      destaqueNumero: "9",
      cor: "#C8102E",
      corTinta: "#FFFFFF",
    },
  },
];

/**
 * Vídeos (Reels) do Plano Completo, em 1080×1920 (9:16). Espaço reservado: quando houver vídeos,
 * coloque o MP4 em public/videos/ e preencha `video`. Sem `video`, mostra só o pôster.
 */
export interface ItemVideo {
  id: string;
  poster: string;
  video?: string;
  legenda: string;
  titulo: string;
  cor: string;
}

export const VIDEOS: ItemVideo[] = [
  { id: "v-aquecimento", poster: "/vitrine/video-aquecimento.jpg", titulo: "Aquecimento", legenda: "Bastidores do aquecimento", cor: "#0B7A3B" },
  { id: "v-lances", poster: "/vitrine/video-lances.jpg", titulo: "Melhores lances", legenda: "Melhores lances da rodada", cor: "#1F1F1F" },
  { id: "v-vestiario", poster: "/vitrine/video-vestiario.jpg", titulo: "Vestiário", legenda: "A preleção antes do jogo", cor: "#06301A" },
];
