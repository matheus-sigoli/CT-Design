"use client";

import { useEffect } from "react";

// Marca <html class="js"> e revela os blocos .revelar ao entrarem na tela.
// Sem JavaScript nada fica escondido: a classe .js nunca é aplicada.
export function Revelar() {
  useEffect(() => {
    const raiz = document.documentElement;
    raiz.classList.add("js");
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll(".revelar").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
