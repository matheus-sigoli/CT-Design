# CT Design — site de flyers esportivos

Site de vendas da **CT Design (Caio Toledo)**: flyers esportivos avulsos, pacote por jogo e planos mensais, com o pedido fechando no WhatsApp (+55 11 98147-0183).

Feito por **DEV.SIGOLI**.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # produção
```

Deploy: importe a pasta na Vercel (framework Next.js, sem variáveis obrigatórias). Opcional: `NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br` para metadados, sitemap e JSON-LD.

## Onde editar

| O quê | Arquivo |
|---|---|
| Preços, planos e o que cada um inclui | `src/data/catalogo.ts` |
| WhatsApp, Instagram, nome | `src/data/site.ts` |
| Artes da vitrine e vídeos | `src/data/vitrine.ts` + imagens em `public/vitrine/` |
| Clientes (Barcelapa FC, CAAB FC, Inferno Vermelho, GG Cup) | `src/data/parceiros.ts` + artes em `public/parceiros/<id>/` |
| Textos da página | `src/app/page.tsx` |
| Política de privacidade e termos | `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx` |
| Cores e tipografia | `src/app/globals.css` (bloco Tokens) |
| Animações Lottie | `public/lottie/` (geradas por `scripts/gerar-lottie.mjs`) |

### Trocar os placeholders pelas artes reais
As 12 artes e os 3 pôsteres de vídeo em `public/vitrine/` são **placeholders com times fictícios**. Para usar as artes do Caio:
Medidas: **feed 1080×1350**, **story 1080×1920**, **vídeo 1080×1920**.

1. Exporte cada arte (JPG ou WebP) e coloque em `public/vitrine/`. Stories levam `formato: "story"`.
2. Em `src/data/vitrine.ts`, troque `src`, `alt` e `legenda` de cada item.
3. Vídeos: coloque o MP4 em `public/videos/` e preencha o campo `video` do item em `VIDEOS`.

### Artes dos clientes
Cada cliente tem uma pasta em `public/parceiros/` (`barcelapa`, `caab`, `inferno-vermelho`, `ggcup`) com `logo.webp` e as artes (`flyer-1.jpg`…, 1080 px de largura). Para adicionar uma arte, coloque o arquivo na pasta e liste em `artes` do cliente em `src/data/parceiros.ts`:
```ts
artes: [feed("/parceiros/caab/flyer-1.jpg", "Arte de escalação do CAAB FC", 1350)],
```
O CAAB ainda não tem artes: enquanto `artes` estiver vazio, o painel mostra o escudo.

## Segurança
- **Nenhum dado pessoal é coletado**: o briefing do "Monte sua arte" só vira o texto do link `wa.me`, montado no navegador. Não há backend, banco ou API.
- Entrada do visitante limitada em tamanho, sem caracteres de controle/bidi e codificada com `encodeURIComponent` (`src/lib/whatsapp.ts`).
- **CSP com nonce por requisição** (`src/proxy.ts`): scripts só do próprio site, sem `unsafe-eval` em produção, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'none'`. Lottie usa o build `lottie_light` (sem `eval`).
- Headers: HSTS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, COOP/CORP (`next.config.ts`). Sem `X-Powered-By` e sem source maps no cliente.
- Fontes servidas pelo próprio site (sem Google Fonts), sem rastreadores → sem banner de cookies.
- Links externos com `rel="noopener noreferrer"`. `npm audit`: 0 vulnerabilidades.

## Testes
Com o servidor rodando:
```bash
python3 scripts/testar-e2e.py http://localhost:3000     # verificações (XSS, mensagem, filtros, CSP, sem JS…)
python3 scripts/inspecionar.py http://localhost:3000 /tmp/shot   # screenshots em 1440/768/390
```

## Documentação
- `CONTEXT.md` — glossário (avulso, pacote por jogo, planos, briefing…)
- `docs/adr/` — decisões de arquitetura
- `docs/DESIGN.md` — direção visual e tokens
