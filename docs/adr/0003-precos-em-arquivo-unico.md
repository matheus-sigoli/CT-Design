# ADR 0003 — Preços completos, num único arquivo de dados

**Status:** aceito · 2026-12-17

## Decisão
O site mostra todos os preços. Produtos e planos ficam em `src/data/catalogo.ts`, fonte única para cards, mensagens de WhatsApp e JSON-LD.

## Consequências
Atualizar a tabela de valores = editar um arquivo. Nenhum preço escrito à mão em componentes.
