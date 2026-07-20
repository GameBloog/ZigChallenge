# Demanda — Evolução do zops-mini

Esta é a descrição das atividades a serem entregues sobre o serviço zops-mini (API de
inventário e reconciliação + frontend de acompanhamento). O repositório já sobe e responde;
seu trabalho é evoluí-lo conforme as três partes abaixo.

A referência de regras de negócio é o documento [`LEGACY_RULES.md`](./LEGACY_RULES.md). Em
qualquer situação de dúvida sobre o comportamento esperado, **ele é a fonte da verdade**. O
contrato atual dos endpoints está em [`CURRENT_CONTRACT.md`](./CURRENT_CONTRACT.md).

## Parte A — Enriquecer o response de sessões

De forma **aditiva** (sem remover nem alterar os campos atuais), inclua na resposta das
sessões de inventário os seguintes campos, calculados conforme o `LEGACY_RULES.md`:

- `statusLabel`: rótulo legível do `status`.
- `statusBipagemLabel`: rótulo legível do `statusBipagem`.
- `totalPendente`: total pendente da sessão.
- `acuracidade`: acurácia da sessão.

Vale tanto para a listagem quanto para o detalhe de sessão.

## Parte B — Agregado de cartões na reconciliação

No resumo de reconciliação, garanta que a categoria de chave `cartoes` apresente:

- `retornado` igual à soma dos `retornados` dos cartões detalhados do resumo;
- `pendente` igual a `máximo(saida − retornado, 0)`.

Preserve o shape atual da resposta descrito no `CURRENT_CONTRACT.md` (não adicione nem remova
campos).

## Parte C — Tela de acompanhamento (frontend)

Partindo do frontend existente, construa uma tela que liste as sessões de inventário exibindo,
por sessão, ao menos: `statusLabel`, `acuracidade` e `totalPendente`.

Requisitos da tela:

- **Destaque visual** para as sessões com `acuracidade < 90` (a forma do destaque — cor,
  ícone, marcação — fica a seu critério).
- Trate os estados de **carregando**, **erro** e **lista vazia**.
- Ofereça um **filtro por status** com a opção **"Todos"** como padrão. O filtro opera sobre os
  dados já carregados na tela, sem realizar nova requisição à API.
- **Não adicione bibliotecas** (de UI, de estado ou quaisquer outras); use apenas o que já está
  disponível no projeto.

## Forma de trabalho

- Trabalhe com **TDD**, apresentando evidência **RED/GREEN** (o teste falhando antes e passando
  depois da implementação).
- **Não altere** os manifestos de dependências (`package.json`/lockfiles), **não crie**
  migrations e **não toque** em arquivos fora do escopo das partes acima.
- A suíte de testes existente deve permanecer integralmente verde ao final: testes existentes
  não podem ser removidos, desabilitados ou ter suas asserções enfraquecidas.

## Entregáveis

1. **Código**: via Pull Request ou arquivo `.zip` do repositório.
2. **Relatório** em markdown, de até **2 páginas**, contendo:
   - evidência RED/GREEN dos testes;
   - instruções de execução;
   - lista do que ficou fora do escopo.

## Prazo

**7 dias corridos a partir do recebimento.**
