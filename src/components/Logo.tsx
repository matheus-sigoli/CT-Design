// Monograma CT redesenhado em vetor a partir de Logo.jpg: um círculo aberto
// (arco) atravessado pelo T. Usa currentColor.
export const ARCO_CT = "M848.1 484.7A268.5 268.5 0 1 0 856.2 747";

export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="300 300 640 640"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={ARCO_CT} fill="none" stroke="currentColor" strokeWidth="73" />
      <rect x="545" y="523" width="377" height="74" fill="currentColor" />
      <rect x="670" y="560" width="72" height="292" fill="currentColor" />
    </svg>
  );
}
