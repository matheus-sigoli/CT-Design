"use client";

import Image from "next/image";
import { useState } from "react";
import { MODALIDADES, type Modalidade } from "@/data/catalogo";
import type { ItemVitrine } from "@/data/vitrine";

type Filtro = "Todas" | Modalidade | "Stories";
const FILTROS: Filtro[] = ["Todas", ...MODALIDADES, "Stories"];

export function Galeria({ itens }: { itens: Omit<ItemVitrine, "props">[] }) {
  const [filtro, setFiltro] = useState<Filtro>("Todas");
  const visiveis =
    filtro === "Todas"
      ? itens
      : filtro === "Stories"
        ? itens.filter((i) => i.formato === "story")
        : itens.filter((i) => i.modalidade === filtro);

  return (
    <div className="vitrine">
      <div className="vitrine-topo">
        <h3 className="titulo h3">Para campo, futsal, society e várzea, no feed e no story</h3>
        <div className="filtros" role="group" aria-label="Filtrar artes">
          {FILTROS.map((f) => (
            <button key={f} type="button" className="filtro" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <ul className="galeria" aria-live="polite">
        {visiveis.map((i) => {
          const story = i.formato === "story";
          return (
            <li key={`${filtro}-${i.id}`}>
              <figure>
                <Image
                  src={i.src}
                  alt={i.alt}
                  width={1080}
                  height={story ? 1920 : 1350}
                  sizes="(max-width: 900px) 50vw, 25vw"
                />
                <figcaption>
                  {i.legenda} · {story ? "1080 × 1920" : "1080 × 1350"}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
