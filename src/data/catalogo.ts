// Fonte única de preços (TABELA DE VALORES 2027). Edite só aqui.

export type TipoArte = "matchday" | "escalacao" | "resultado" | "destaque";

export const TIPOS_ARTE: Record<TipoArte, { nome: string; quando: string; descricao: string }> = {
  matchday: {
    nome: "Pré-jogo (Matchday)",
    quando: "Dias antes do jogo",
    descricao: "Anuncia o confronto: adversário, data, horário e local.",
  },
  escalacao: {
    nome: "Escalação",
    quando: "Antes do apito inicial",
    descricao: "Os titulares do dia, com número e posição.",
  },
  resultado: {
    nome: "Resultado",
    quando: "Logo após o apito final",
    descricao: "O placar final para a torcida comemorar no feed.",
  },
  destaque: {
    nome: "Destaque da partida",
    quando: "No dia seguinte",
    descricao: "O nome do jogo: quem decidiu, com número e lance.",
  },
};

export const ORDEM_CICLO: TipoArte[] = ["matchday", "escalacao", "resultado", "destaque"];

export type ProdutoId = "avulso" | "pacote-jogo" | "plano-basico" | "plano-completo";

export interface Produto {
  id: ProdutoId;
  nome: string;
  preco: number;
  periodo?: "mês";
  artes: number;
  resumo: string;
  inclui: string[];
}

export const PRODUTOS: Record<ProdutoId, Produto> = {
  avulso: {
    id: "avulso",
    nome: "Arte avulsa",
    preco: 45,
    artes: 1,
    resumo: "Uma arte, do tipo que o jogo pedir.",
    inclui: ["Pré-jogo, escalação, resultado ou destaque", "No estilo e nas cores do seu clube"],
  },
  "pacote-jogo": {
    id: "pacote-jogo",
    nome: "Pacote por jogo",
    preco: 180,
    artes: 4,
    resumo: "As quatro artes de uma partida, do anúncio ao destaque.",
    inclui: ["Pré-jogo (Matchday)", "Escalação", "Resultado", "Destaque da partida"],
  },
  "plano-basico": {
    id: "plano-basico",
    nome: "Plano Básico",
    preco: 350,
    periodo: "mês",
    artes: 8,
    resumo: "Para o time que joga toda semana.",
    inclui: ["8 artes por mês", "Identidade visual padronizada", "Artes de jogos e resultados"],
  },
  "plano-completo": {
    id: "plano-completo",
    nome: "Plano Completo",
    preco: 950,
    periodo: "mês",
    artes: 24,
    resumo: "O clube inteiro no feed, dentro e fora de campo.",
    inclui: [
      "24 artes por mês",
      "Artes especiais e institucionais",
      "Vídeos de bastidores e melhores lances",
      "Maior volume de conteúdo",
      "Prioridade nas entregas",
    ],
  },
};

export const MODALIDADES = ["Campo", "Futsal", "Society", "Várzea"] as const;
export type Modalidade = (typeof MODALIDADES)[number];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatarPreco = (valor: number) => brl.format(valor);

export type Formato = "feed" | "story";

export const FORMATOS: Record<Formato, { nome: string; medida: string; proporcao: string }> = {
  feed: { nome: "Feed", medida: "1080 × 1350", proporcao: "4:5" },
  story: { nome: "Story", medida: "1080 × 1920", proporcao: "9:16" },
};
