# ADR 0001 — Todo pedido fecha pelo WhatsApp

**Status:** aceito · 2026-12-17

## Contexto
Venda de ticket baixo (R$ 45 a R$ 950/mês), atendimento pessoal do Caio, pagamento combinado no chat.

## Decisão
O site não tem checkout nem banco. O cliente escolhe produto, preenche o briefing e o site gera um link `https://wa.me/5511981470183?text=...` com a mensagem pronta.

## Consequências
- Nenhum dado pessoal é armazenado ou trafega por servidor nosso → superfície de LGPD mínima.
- O briefing vive só no estado do navegador; é validado, limitado em tamanho e codificado (`encodeURIComponent`) antes de virar URL.
- Sem métricas de conversão no servidor; se necessário, usar analytics sem cookies (Vercel Analytics).
