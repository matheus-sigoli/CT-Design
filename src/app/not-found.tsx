import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";

export default function NaoEncontrada() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="legal">
        <div className="moldura">
          <h1 className="titulo">Bola fora: esta página não existe.</h1>
          <p className="apoio">O endereço pode ter mudado. Volte para o início e veja as artes e os preços.</p>
          <p className="hero-acoes">
            <Link className="botao botao-verde" href="/">
              Voltar para o início
            </Link>
          </p>
        </div>
      </main>
      <Rodape />
    </>
  );
}
