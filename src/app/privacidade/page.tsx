import type { Metadata } from "next";
import { connection } from "next/server";
import { PaginaLegal } from "@/components/PaginaLegal";
import { SITE } from "@/data/site";
import { LINK_CONTATO } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como o site da CT Design trata os seus dados, conforme a LGPD.",
  alternates: { canonical: "/privacidade" },
};

export default async function Privacidade() {
  await connection();
  return (
    <PaginaLegal titulo="Política de privacidade" atualizado="17 de dezembro de 2026">
      <p>
        Esta política explica como o site da {SITE.nome} trata informações pessoais, de acordo com a Lei Geral de
        Proteção de Dados (Lei nº 13.709/2018, LGPD).
      </p>

      <h2>Quem é o responsável</h2>
      <p>
        O controlador dos dados é a {SITE.nome} ({SITE.responsavel}). O canal para qualquer assunto de privacidade é o{" "}
        <a href={LINK_CONTATO} target="_blank" rel="noopener noreferrer">
          WhatsApp {SITE.whatsappExibicao}
        </a>
        .
      </p>

      <h2>O que o site coleta</h2>
      <p>
        O site não tem cadastro, login, banco de dados nem formulário que envie informações a um servidor. Ele não
        coleta nem armazena dados pessoais.
      </p>
      <p>
        No “Monte sua arte”, o que você digita (seu nome, o time, o adversário, a data e as observações) fica só no seu
        navegador e serve apenas para montar o texto de uma mensagem. Ao tocar em “Enviar pedido no WhatsApp”, o
        WhatsApp abre com essa mensagem e você decide se quer enviá-la. Ao fechar ou recarregar a página, esses campos
        são apagados.
      </p>

      <h2>Quando você fala com a gente no WhatsApp</h2>
      <p>
        Se você enviar a mensagem, a conversa acontece no WhatsApp, que é um serviço da Meta e segue a política de
        privacidade dela. Os dados que você mandar na conversa (nome, telefone, escudo, fotos e nomes de jogadores) são
        usados só para produzir as artes que você pediu e combinar o pagamento e a entrega. A base legal é a execução
        do serviço que você contratou (art. 7º, V, da LGPD).
      </p>
      <p>
        Ao enviar fotos e nomes de jogadores, você confirma que tem autorização para usá-los nas artes do time.
      </p>

      <h2>Cookies e rastreamento</h2>
      <p>
        O site não usa cookies de publicidade, pixels de rastreamento nem ferramentas de análise de terceiros. Por
        isso não há aviso de cookies.
      </p>
      <p>
        A hospedagem (Vercel) registra dados técnicos de acesso, como endereço IP e navegador, para segurança e
        funcionamento do serviço, conforme a política dela.
      </p>

      <h2>Links externos</h2>
      <p>
        Os links para o WhatsApp e o Instagram levam a serviços de terceiros, que têm as suas próprias políticas de
        privacidade.
      </p>

      <h2>Seus direitos</h2>
      <p>Pela LGPD, você pode pedir a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos dados seus e acesso a eles;</li>
        <li>correção de dados incompletos ou errados;</li>
        <li>exclusão das conversas e arquivos que você enviou;</li>
        <li>informações sobre com quem os dados foram compartilhados.</li>
      </ul>
      <p>Basta pedir pelo WhatsApp. Também é possível reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>

      <h2>Segurança</h2>
      <p>
        O site é servido só por conexão criptografada (HTTPS) e usa cabeçalhos de segurança que bloqueiam scripts de
        outras origens e impedem que ele seja aberto dentro de outros sites.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>Se esta política mudar, a data no topo da página será atualizada.</p>
    </PaginaLegal>
  );
}
