import { SITE } from "@/data/site";
import { FORMATOS, PRODUTOS, TIPOS_ARTE, formatarPreco, type Formato, type ProdutoId, type TipoArte } from "@/data/catalogo";

// Limites de tamanho de cada campo do briefing. Nada é enviado a servidor algum:
// o texto só vira a mensagem do link do WhatsApp, montado no navegador.
export const LIMITES = {
  nome: 60,
  time: 40,
  adversario: 40,
  observacoes: 280,
  placar: 2,
} as const;

// Remove caracteres de controle e de direção bidirecional (usados para
// disfarçar texto), colapsa espaços e corta no limite.
const PROIBIDOS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

export function limpar(valor: string, limite: number, multilinha = false): string {
  let v = valor.replace(PROIBIDOS, "");
  v = multilinha ? v.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : v.replace(/\s+/g, " ");
  return v.trim().slice(0, limite);
}

export function limparPlacar(valor: string): string {
  return valor.replace(/\D/g, "").slice(0, LIMITES.placar);
}

export interface Briefing {
  produto: ProdutoId;
  tipo: TipoArte;
  formato: Formato;
  nome: string;
  time: string;
  adversario: string;
  modalidade: string;
  data: string; // AAAA-MM-DD
  placarCasa: string;
  placarFora: string;
  observacoes: string;
}

const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

function formatarData(iso: string): string {
  if (!DATA_ISO.test(iso)) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export function montarMensagem(b: Briefing): string {
  const produto = PRODUTOS[b.produto];
  const linhas: string[] = ["Olá, Caio! Vim pelo site da CT Design.", ""];

  const preco = `${formatarPreco(produto.preco)}${produto.periodo ? "/mês" : ""}`;
  linhas.push(`*Quero:* ${produto.nome} (${preco})`);
  if (b.produto === "avulso") linhas.push(`*Tipo de arte:* ${TIPOS_ARTE[b.tipo].nome}`);
  const formato = FORMATOS[b.formato] ?? FORMATOS.feed;
  linhas.push(`*Formato:* ${formato.nome} (${formato.medida})`);

  const nome = limpar(b.nome, LIMITES.nome);
  const time = limpar(b.time, LIMITES.time);
  const adversario = limpar(b.adversario, LIMITES.adversario);
  const obs = limpar(b.observacoes, LIMITES.observacoes, true);
  const data = formatarData(b.data);
  const casa = limparPlacar(b.placarCasa);
  const fora = limparPlacar(b.placarFora);

  if (nome) linhas.push(`*Meu nome:* ${nome}`);
  if (time) linhas.push(`*Time:* ${time}`);
  if (adversario) linhas.push(`*Adversário:* ${adversario}`);
  if (b.modalidade) linhas.push(`*Modalidade:* ${b.modalidade}`);
  if (data) linhas.push(`*Data do jogo / prazo:* ${data}`);
  if (b.produto === "avulso" && b.tipo === "resultado" && casa && fora) {
    linhas.push(`*Placar:* ${casa} x ${fora}`);
  }
  if (obs) linhas.push("", `*Observações:* ${obs}`);

  return linhas.join("\n");
}

export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function linkProduto(id: ProdutoId): string {
  const p = PRODUTOS[id];
  const preco = `${formatarPreco(p.preco)}${p.periodo ? "/mês" : ""}`;
  return linkWhatsApp(`Olá, Caio! Vim pelo site da CT Design e quero o *${p.nome}* (${preco}).`);
}

export function linkOrcamento(servico: string): string {
  return linkWhatsApp(`Olá, Caio! Vim pelo site da CT Design e quero um orçamento de *${servico}*.`);
}

export const LINK_CONTATO = linkWhatsApp("Olá, Caio! Vim pelo site da CT Design e quero fazer um pedido.");
