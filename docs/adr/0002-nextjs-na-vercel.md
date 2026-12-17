# ADR 0002 — Next.js (App Router) + TypeScript + Tailwind na Vercel

**Status:** aceito · 2026-12-17

## Decisão
Next.js App Router com páginas estáticas (SSG), TypeScript estrito, Tailwind, deploy na Vercel.

## Consequências
- Segurança via headers (CSP com nonce ou estrita, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors 'none').
- Sem rotas de API: nada a explorar do lado do servidor.
- Interatividade em Client Components pequenos; o resto Server Components (boas práticas Vercel).
- Animações Lottie carregadas sob demanda (dynamic import) para não pesar o bundle inicial.
