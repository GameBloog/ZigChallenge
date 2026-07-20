# zops-mini

Serviço interno de inventário e reconciliação de cartões cashless de eventos. O repositório é
um monorepo com dois aplicativos:

- **`api/`** — API HTTP (NestJS) que expõe as sessões de inventário e o resumo de reconciliação.
- **`web/`** — frontend (React + Vite) de acompanhamento.

A documentação de regras de negócio e do contrato da API está em [`docs/`](./docs).

## Requisitos

- Node.js 22 LTS (ver `.nvmrc`).

## Instalação

Na raiz do repositório:

```bash
npm install
```

O comando instala as dependências dos dois workspaces (`api` e `web`).

## Execução

Suba cada aplicativo em um terminal:

```bash
npm run dev:api   # API em http://localhost:3000
npm run dev:web   # Web em http://localhost:5173
```

O frontend acessa a API pelo proxy local em `/api`.

## Testes

```bash
npm test
```

## Estrutura

```
api/     API NestJS (inventário e reconciliação)
web/     Frontend React + Vite
docs/    Regras de negócio e contrato da API
```
