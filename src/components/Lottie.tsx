"use client";

import { useEffect, useRef } from "react";

interface Props {
  src: "/lottie/ct-monograma.json" | "/lottie/ct-check.json";
  className?: string;
  /** Troca a cor do slot (RGBA 0–1). */
  cor?: [number, number, number, number];
  /** Toca quando entra na tela (padrão) ou na montagem. */
  quando?: "visivel" | "montagem";
}

// lottie_light não usa eval (seguro com CSP estrita) e só é baixado quando a
// animação entra na tela.
export function Lottie({ src, className, cor, quando = "visivel" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let destruir: (() => void) | undefined;
    let cancelado = false;

    async function iniciar() {
      const [{ default: lottie }, resposta] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        fetch(src, { credentials: "same-origin" }),
      ]);
      if (cancelado || !resposta.ok || !el) return;
      const dados = await resposta.json();
      if (cor && dados.slots) {
        for (const chave of Object.keys(dados.slots)) dados.slots[chave].p.k = cor;
        const pintar = (o: unknown): void => {
          if (Array.isArray(o)) o.forEach(pintar);
          else if (o && typeof o === "object") {
            const r = o as Record<string, unknown>;
            if (typeof r.sid === "string" && "k" in r) r.k = cor;
            Object.values(r).forEach(pintar);
          }
        };
        pintar(dados.layers);
      }
      const anim = lottie.loadAnimation({ container: el, renderer: "svg", loop: false, autoplay: false, animationData: dados });
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduzir) anim.goToAndStop(anim.totalFrames - 1, true);
      else anim.play();
      destruir = () => anim.destroy();
    }

    if (quando === "montagem") {
      iniciar();
    } else {
      const io = new IntersectionObserver(
        (entradas) => {
          if (entradas.some((e) => e.isIntersecting)) {
            io.disconnect();
            iniciar();
          }
        },
        { threshold: 0.4 },
      );
      io.observe(el);
      return () => {
        cancelado = true;
        io.disconnect();
        destruir?.();
      };
    }
    return () => {
      cancelado = true;
      destruir?.();
    };
  }, [src, cor, quando]);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
