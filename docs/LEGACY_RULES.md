# Regras de Negócio — Inventário e Reconciliação

Este documento descreve as regras de negócio do zops-mini conforme definidas pela área de
Operações. Ele é a **fonte da verdade** do comportamento esperado do sistema: em caso de
dúvida ou divergência de interpretação, o que está escrito aqui prevalece.

As regras abaixo valem para sessões de inventário de cartões cashless de eventos.

## 1. Sessão de inventário

Uma sessão representa a contagem/bipagem dos cartões de um evento. Ela carrega:

- **conformes**: quantidade de itens conferidos e considerados corretos.
- **totalEsperado**: quantidade de itens que se esperava contar na sessão.
- **totalBipado**: quantidade de itens efetivamente bipados até o momento.

## 2. Acurácia da sessão

A **acurácia** mede o quanto do inventário esperado foi conferido como conforme. Ela é
calculada como o número de itens **conformes** dividido pelo **total esperado**, multiplicado
por 100:

> acuracidade = (conformes ÷ totalEsperado) × 100

Regras complementares do cálculo:

- **Quando o total esperado é zero**, não há divisão a fazer; nesse caso a acurácia vale
  **100** (entende-se que não havia nada a conferir, logo não há divergência).
- O resultado é apresentado com **arredondamento comercial (half-up) para 2 casas decimais**.
  No arredondamento half-up, quando a terceira casa decimal é 5 ou mais, a segunda casa é
  aumentada em uma unidade; caso contrário, é mantida. Exemplos: `66,666…` torna-se `66,67`;
  `88,234…` torna-se `88,23`.

## 3. Total pendente

O **total pendente** representa quantos itens ainda faltam bipar em relação ao esperado, nunca
podendo ser negativo:

> totalPendente = máximo( totalEsperado − totalBipado, 0 )

Quando a sessão já bipou tudo o que era esperado (ou mais), o total pendente é 0.

## 4. Rótulos legíveis

Os códigos internos de status têm os seguintes rótulos de exibição:

**Status da sessão (`status`):**

| Código | Rótulo |
|--------|--------|
| `aguardando` | Aguardando |
| `em_andamento` | Em Andamento |
| `finalizada` | Finalizada |
| `cancelada` | Cancelada |

**Status de bipagem (`statusBipagem`):**

| Código | Rótulo |
|--------|--------|
| `nao_iniciada` | Não Iniciada |
| `parcial` | Parcial |
| `completa` | Completa |

## 5. Reconciliação de cartões

A reconciliação compara, por tipo de cartão, o que foi enviado ao evento e o que retornou:

- **saldo** de um tipo de cartão = enviados − retornados.
- No resumo por categoria, a categoria de chave **`cartoes`** consolida todos os tipos de
  cartão: sua **saída** é o total de cartões enviados, seu **retornado** é o total de cartões
  retornados, e seu **pendente** é `máximo(saida − retornado, 0)`.

## 6. Outras regras operacionais

Regras adicionais registradas pela área, para referência geral:

- Uma sessão só pode ser marcada como **Cancelada** enquanto não estiver **Finalizada**;
  sessões finalizadas são imutáveis.
- O `totalBipado` de uma sessão é monotônico ao longo do tempo: ele só aumenta ou permanece
  igual entre conferências, nunca diminui.
- Cartões classificados como cortesia são registrados no evento, mas não compõem a base de
  cálculo de itens conformes.
