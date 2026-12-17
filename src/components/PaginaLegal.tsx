import type { ReactNode } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";

export function PaginaLegal({ titulo, atualizado, children }: { titulo: string; atualizado: string; children: ReactNode }) {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="legal">
        <div className="moldura">
          <h1 className="titulo">{titulo}</h1>
          <p className="nota legal-data">Atualizado em {atualizado}.</p>
          <div className="legal-texto">{children}</div>
        </div>
      </main>
      <Rodape />
    </>
  );
}
