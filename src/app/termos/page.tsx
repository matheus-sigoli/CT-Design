import type { Metadata } from "next";
import { connection } from "next/server";
import { PaginaLegal } from "@/components/PaginaLegal";
import { SITE } from "@/data/site";
import { LINK_CONTATO } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Condições de uso do site e de contratação das artes da CT Design.",
  alternates: { canonical: "/termos" },
};

export default async function Termos() {
  await connection();
  return (
    <PaginaLegal titulo="Termos de uso" atualizado="17 de dezembro de 2026">
      <p>
        Estes termos valem para o uso do site da {SITE.nome} ({SITE.responsavel}) e para os pedidos feitos a partir dele.
      </p>

      <h2>O site</h2>
      <p>
        O site apresenta os serviços, os preços e exemplos de artes. Nenhuma compra é concluída nele: todo pedido é
        confirmado na conversa pelo{" "}
        <a href={LINK_CONTATO} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        , onde prazo, pagamento e detalhes são acertados.
      </p>

      <h2>Preços</h2>
      <p>
        Os preços mostrados seguem a tabela de 2027 e podem mudar. Vale o preço confirmado na conversa no momento do
        pedido.
      </p>

      <h2>Exemplos de artes</h2>
      <p>
        As artes da vitrine usam times fictícios e servem para mostrar o estilo do trabalho. A prévia do “Monte sua
        arte” é ilustrativa: a arte final é feita sob medida para o seu clube.
      </p>

      <h2>Material enviado pelo cliente</h2>
      <p>
        Ao enviar escudos, fotos e nomes, você declara ter o direito de usá-los e autoriza o uso deles nas artes
        encomendadas.
      </p>

      <h2>Uso das artes</h2>
      <p>
        Depois de paga, a arte pode ser usada pelo cliente nas redes e nos materiais do clube. A {SITE.nome} pode mostrar
        o trabalho no próprio portfólio, salvo se você pedir o contrário.
      </p>

      <h2>Conteúdo do site</h2>
      <p>
        Textos, marca e artes deste site pertencem à {SITE.nome} e não podem ser copiados para uso comercial sem
        autorização.
      </p>

      <h2>Contato</h2>
      <p>Dúvidas sobre estes termos podem ser enviadas pelo WhatsApp {SITE.whatsappExibicao}.</p>
    </PaginaLegal>
  );
}
