# CT Design — Plano de design

Modo: **Persuade** (página de venda). Ação única: abrir a Conversa de Pedido no WhatsApp.

## Inventário do assunto
- CT = Caio Toledo; Instagram **@toledo.design10** → o "10", a camisa do armador.
- Logo: um círculo aberto atravessado por um T, que lembra o círculo central e a linha do meio-campo.
- O produto segue o **ciclo de um jogo**: Matchday (dias antes) → Escalação (antes do apito) → Resultado (logo após o apito final) → Destaque (dia seguinte).
- Plano = calendário do mês: 8 artes ou 24 artes.
- Modalidades: campo, futsal, society, várzea.
- Objetos do mundo: placar eletrônico, placa de substituição, número nas costas da camisa, súmula.

## A ideia
> Nesta página, **o ciclo de um jogo (Matchday → Escalação → Resultado → Destaque)** vira **a espinha da página**: o hero mostra as quatro artes empilhadas e o construtor deixa o visitante fazer a própria arte desse ciclo.

**A coisa viva:** "Monte sua arte". O visitante escolhe o tipo, digita os nomes dos times, a data ou o placar, e vê um flyer no estilo CT sendo montado ao vivo. O botão abre o WhatsApp com tudo preenchido. Funciona com o polegar e, sem JavaScript, continua sendo um formulário que monta o link.

## Tokens
| Nome | Hex | Papel |
|---|---|---|
| Preto Logo | `#000000` | fundo principal (o mesmo preto da logo, não um quase-preto) |
| Branco | `#FFFFFF` | tinta sobre o preto |
| Verde Gramado | `#3DFF7A` | ação, foco e um único destaque por tela |
| Gramado Noturno | `#06301A` | campo de cor de uma seção (Planos) |
| Cal | `#F1F1EC` | campo claro (Preços), com tinta preta |
| Grafite | `#1A1A1A` | um degrau de tom para superfícies sobre o preto |

Tipografia: **Archivo** variável (uma família só). Títulos em largura 62–75 (condensada) e peso 800–900, em caixa normal e com tracking negativo; corpo em largura 100, 17–18px. Os números usam figuras tabulares.

## Layout
Página one-page, alinhada à esquerda, com margens laterais de 20/32px e um grid de 12 colunas.
```
[CT]  Artes  Preços  Planos  Dúvidas        [Pedir no WhatsApp]
H1 enorme condensado (2 linhas)        | 4 flyers empilhados
frase de apoio · [Montar minha arte]   | (o ciclo do jogo)
-------------------------------------------------------------
O ciclo do jogo: 4 artes em linha, cada uma com a hora em que é postada
Monte sua arte: formulário | prévia ao vivo 4:5
Preços (campo Cal): Avulso R$ 45 | Pacote por Jogo R$ 180 (números de placar)
Planos (Gramado Noturno): Básico 8 / Completo 24, com grade do mês preenchida
Vídeos: 3 espaços 9:16
Como funciona (lista ordenada real) | Outros serviços
Dúvidas (details)
Rodapé: "CT DESIGN" na largura toda, Instagram, WhatsApp, legal, feito por DEV.SIGOLI
```

## Revisão contra o padrão
Preto com verde ácido é um padrão comum de página gerada, mas aqui foi a cor escolhida pelo cliente e o preto vem da própria logo. Para fugir do genérico:
- o verde vira o **gramado**, um campo de cor de verdade (Gramado Noturno), e não um neon solto;
- os preços ganham um campo claro;
- o único elemento ousado é a tipografia condensada gigante;
- nada de cards com ícone, gradientes, sombras, rótulos em caixa alta ou fonte monoespaçada.
