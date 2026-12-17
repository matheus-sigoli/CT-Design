"use client";

import { useDeferredValue, useId, useMemo, useState, type ChangeEvent } from "react";
import { Flyer } from "@/components/Flyer";
import { Lottie } from "@/components/Lottie";
import { WhatsAppIcone } from "@/components/Icones";
import {
  FORMATOS,
  MODALIDADES,
  ORDEM_CICLO,
  PRODUTOS,
  TIPOS_ARTE,
  formatarPreco,
  type Formato,
  type ProdutoId,
  type TipoArte,
} from "@/data/catalogo";
import { LIMITES, limpar, limparPlacar, linkWhatsApp, montarMensagem, type Briefing } from "@/lib/whatsapp";

const ORDEM_PRODUTOS: ProdutoId[] = ["avulso", "pacote-jogo", "plano-basico", "plano-completo"];

const INICIAL: Briefing = {
  produto: "avulso",
  tipo: "matchday",
  formato: "feed",
  nome: "",
  time: "",
  adversario: "",
  modalidade: "Campo",
  data: "",
  placarCasa: "",
  placarFora: "",
  observacoes: "",
};

const DIAS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

function dataDoFlyer(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "Data do jogo";
  const [a, m, d] = iso.split("-").map(Number);
  const dia = new Date(Date.UTC(a, m - 1, d)).getUTCDay();
  return `${DIAS[dia]} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
}

export function Construtor() {
  const [b, setB] = useState<Briefing>(INICIAL);
  const [enviado, setEnviado] = useState(false);
  const id = useId();
  const previa = useDeferredValue(b);

  const atualizar =
    (campo: keyof Briefing, limite?: number) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const valor = limite ? e.target.value.slice(0, limite) : e.target.value;
      setB((atual) => ({ ...atual, [campo]: valor }));
      setEnviado(false);
    };

  const href = useMemo(() => linkWhatsApp(montarMensagem(b)), [b]);
  const produto = PRODUTOS[b.produto];
  const tipoPrevia: TipoArte = previa.produto === "avulso" ? previa.tipo : "matchday";
  const mostraPlacar = b.produto === "avulso" && b.tipo === "resultado";

  return (
    <div className="construtor">
      <form className="form" onSubmit={(e) => e.preventDefault()} noValidate aria-describedby={`${id}-aviso`}>
        <fieldset>
          <legend>O que você quer?</legend>
          <div className="opcoes">
            {ORDEM_PRODUTOS.map((pid) => {
              const p = PRODUTOS[pid];
              return (
                <label className="opcao" key={pid}>
                  <input
                    type="radio"
                    name="produto"
                    value={pid}
                    checked={b.produto === pid}
                    onChange={() => {
                      setB((a) => ({ ...a, produto: pid }));
                      setEnviado(false);
                    }}
                  />
                  <span>
                    {p.nome}
                    <small>
                      {formatarPreco(p.preco)}
                      {p.periodo ? "/mês" : ""} · {p.artes} {p.artes === 1 ? "arte" : "artes"}
                    </small>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {b.produto === "avulso" ? (
          <fieldset>
            <legend>Qual arte?</legend>
            <div className="opcoes">
              {ORDEM_CICLO.map((t) => (
                <label className="opcao" key={t}>
                  <input
                    type="radio"
                    name="tipo"
                    value={t}
                    checked={b.tipo === t}
                    onChange={() => {
                      setB((a) => ({ ...a, tipo: t }));
                      setEnviado(false);
                    }}
                  />
                  <span>
                    {TIPOS_ARTE[t].nome}
                    <small>{TIPOS_ARTE[t].quando}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <fieldset>
          <legend>Formato</legend>
          <div className="opcoes">
            {(Object.keys(FORMATOS) as Formato[]).map((f) => (
              <label className="opcao" key={f}>
                <input
                  type="radio"
                  name="formato"
                  value={f}
                  checked={b.formato === f}
                  onChange={() => {
                    setB((a) => ({ ...a, formato: f }));
                    setEnviado(false);
                  }}
                />
                <span>
                  {FORMATOS[f].nome}
                  <small>
                    {FORMATOS[f].medida} px · {FORMATOS[f].proporcao}
                  </small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="linha">
          <div className="campo">
            <label htmlFor={`${id}-time`}>Seu time</label>
            <input
              id={`${id}-time`}
              name="time"
              autoComplete="organization"
              maxLength={LIMITES.time}
              placeholder="Ex.: Aurora FC…"
              spellCheck={false}
              value={b.time}
              onChange={atualizar("time", LIMITES.time)}
            />
          </div>
          <div className="campo">
            <label htmlFor={`${id}-adv`}>Adversário</label>
            <input
              id={`${id}-adv`}
              name="adversario"
              autoComplete="off"
              maxLength={LIMITES.adversario}
              placeholder="Ex.: EC Mirante…"
              spellCheck={false}
              value={b.adversario}
              onChange={atualizar("adversario", LIMITES.adversario)}
            />
          </div>
        </div>

        <div className="linha">
          <div className="campo">
            <label htmlFor={`${id}-mod`}>Modalidade</label>
            <select id={`${id}-mod`} name="modalidade" value={b.modalidade} onChange={atualizar("modalidade")}>
              {MODALIDADES.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
          <div className="campo">
            <label htmlFor={`${id}-data`}>Data do jogo ou prazo</label>
            <input id={`${id}-data`} name="data" type="date" value={b.data} onChange={atualizar("data")} />
          </div>
        </div>

        {mostraPlacar ? (
          <fieldset>
            <legend>Placar</legend>
            <div className="placar-campos">
              <input
                aria-label="Gols do seu time"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                placeholder="0"
                value={b.placarCasa}
                onChange={(e) => setB((a) => ({ ...a, placarCasa: limparPlacar(e.target.value) }))}
                className="campo-placar"
              />
              <span aria-hidden="true">x</span>
              <input
                aria-label="Gols do adversário"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                placeholder="0"
                value={b.placarFora}
                onChange={(e) => setB((a) => ({ ...a, placarFora: limparPlacar(e.target.value) }))}
                className="campo-placar"
              />
            </div>
          </fieldset>
        ) : null}

        <div className="campo">
          <label htmlFor={`${id}-nome`}>Seu nome</label>
          <input
            id={`${id}-nome`}
            name="nome"
            autoComplete="name"
            maxLength={LIMITES.nome}
            placeholder="Ex.: Ana Lima…"
            value={b.nome}
            onChange={atualizar("nome", LIMITES.nome)}
          />
        </div>

        <div className="campo">
          <label htmlFor={`${id}-obs`}>Observações</label>
          <textarea
            id={`${id}-obs`}
            name="observacoes"
            maxLength={LIMITES.observacoes}
            placeholder="Cores do clube, competição, ideia para a arte…"
            value={b.observacoes}
            onChange={atualizar("observacoes", LIMITES.observacoes)}
          />
          <div className="campo-ajuda">
            <span>Escudo e fotos você manda direto no WhatsApp.</span>
            <span aria-live="polite">
              {b.observacoes.length}/{LIMITES.observacoes}
            </span>
          </div>
        </div>

        <div className="form-enviar">
          <p className="form-total">
            <span>{produto.nome}</span>
            <strong>
              {formatarPreco(produto.preco)}
              {produto.periodo ? "/mês" : ""}
            </strong>
          </p>
          <a
            className="botao botao-verde"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setEnviado(true)}
          >
            <WhatsAppIcone />
            Enviar pedido no WhatsApp
          </a>
          <p id={`${id}-aviso`} className="nota" aria-live="polite">
            {enviado ? (
              <span className="aviso-ok">
                <Lottie src="/lottie/ct-check.json" className="lottie-ok" quando="montagem" />
                Pedido aberto no WhatsApp. É só tocar em enviar.
              </span>
            ) : (
              "Nada do que você digita fica salvo no site: vira só o texto da mensagem para o Caio."
            )}
          </p>
        </div>
      </form>

      <div className={`construtor-previa construtor-previa--${previa.formato}`}>
        <Flyer
          tipo={tipoPrevia}
          formato={previa.formato}
          time={limpar(previa.time, LIMITES.time)}
          adversario={limpar(previa.adversario, LIMITES.adversario)}
          modalidade={previa.modalidade}
          data={dataDoFlyer(previa.data)}
          placarCasa={previa.placarCasa}
          placarFora={previa.placarFora}
          destaqueNome="Nome do craque"
        />
        <p className="nota">Prévia ilustrativa. A arte final é feita pelo Caio, com o escudo, as cores e as fotos do seu clube.</p>
      </div>
    </div>
  );
}
