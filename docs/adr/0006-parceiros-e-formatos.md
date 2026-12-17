# ADR 0006 — Seção de parceiros e formato story

**Status:** aceito · 2026-12-17

## Contexto
O Barcelapa FC e a GG Cup 2026 são clientes/parceiros da CT Design. As artes são entregues em feed (1080×1350) e story (1080×1920); vídeos também em 1080×1920.

## Decisão
- Seção "Quem joga com a CT." com um painel por parceiro, nas cores de cada um (listras preto e branco + dourado; preto e dourado), dados dos perfis públicos e links do Instagram.
- O site não reproduz escudos nem copia imagens do Instagram: as artes reais entram em `public/parceiros/<id>/` e são listadas em `src/data/parceiros.ts`. Sem artes, o painel aparece sozinho.
- O construtor ganha a escolha Feed/Story; a prévia troca de proporção e a mensagem informa o formato.
- A vitrine ganha stories e o filtro "Stories".
