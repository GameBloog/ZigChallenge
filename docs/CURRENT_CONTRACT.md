# Contrato Atual da API

Descreve os endpoints expostos hoje pela API do zops-mini, com exemplos de requisição e
resposta no estado atual. Base local: `http://localhost:3000`, prefixo global `/api`.

**Estabilidade do contrato**: os campos existentes descritos aqui **não podem ser removidos**
nem ter seu **tipo ou semântica alterados**. Evoluções devem ser aditivas.

---

## GET /api/inventory/sessions

Lista todas as sessões de inventário.

**Requisição**

```
GET /api/inventory/sessions
```

**Resposta `200 OK`**

```json
[
  { "id": "S01", "status": "aguardando", "statusBipagem": "nao_iniciada", "conformes": 0, "totalEsperado": 100, "totalBipado": 0 },
  { "id": "S02", "status": "aguardando", "statusBipagem": "nao_iniciada", "conformes": 0, "totalEsperado": 0, "totalBipado": 0 },
  { "id": "S03", "status": "em_andamento", "statusBipagem": "parcial", "conformes": 40, "totalEsperado": 100, "totalBipado": 50 },
  { "id": "S04", "status": "em_andamento", "statusBipagem": "parcial", "conformes": 45, "totalEsperado": 60, "totalBipado": 50 },
  { "id": "S05", "status": "em_andamento", "statusBipagem": "completa", "conformes": 90, "totalEsperado": 100, "totalBipado": 100 },
  { "id": "S06", "status": "finalizada", "statusBipagem": "completa", "conformes": 95, "totalEsperado": 100, "totalBipado": 100 },
  { "id": "S07", "status": "finalizada", "statusBipagem": "completa", "conformes": 150, "totalEsperado": 150, "totalBipado": 170 },
  { "id": "S08", "status": "finalizada", "statusBipagem": "parcial", "conformes": 200, "totalEsperado": 300, "totalBipado": 250 },
  { "id": "S09", "status": "cancelada", "statusBipagem": "nao_iniciada", "conformes": 0, "totalEsperado": 80, "totalBipado": 0 },
  { "id": "S10", "status": "cancelada", "statusBipagem": "parcial", "conformes": 10, "totalEsperado": 40, "totalBipado": 25 }
]
```

Cada sessão contém os campos: `id` (string), `status` (string), `statusBipagem` (string),
`conformes` (number), `totalEsperado` (number), `totalBipado` (number).

---

## GET /api/inventory/sessions/:id

Retorna uma sessão pelo identificador.

**Requisição**

```
GET /api/inventory/sessions/S05
```

**Resposta `200 OK`**

```json
{ "id": "S05", "status": "em_andamento", "statusBipagem": "completa", "conformes": 90, "totalEsperado": 100, "totalBipado": 100 }
```

**Resposta `404 Not Found`** — quando o `id` não existe:

```
GET /api/inventory/sessions/ZZZ
```

```json
{ "message": "Sessão não encontrada", "error": "Not Found", "statusCode": 404 }
```

---

## GET /api/reconciliation/summary

Retorna o resumo de reconciliação de cartões.

**Requisição**

```
GET /api/reconciliation/summary
```

**Resposta `200 OK`**

```json
{
  "cartoes": [
    { "tipo": "pulseira", "enviados": 500, "retornados": 480, "saldo": 20 },
    { "tipo": "cartao_avulso", "enviados": 200, "retornados": 190, "saldo": 10 }
  ],
  "categorias": [
    { "chave": "cartoes", "saida": 700, "retornado": 0, "pendente": 700 },
    { "chave": "estorno", "saida": 50, "retornado": 45, "pendente": 5 }
  ]
}
```

Estrutura da resposta:

- `cartoes`: lista de `{ tipo (string), enviados (number), retornados (number), saldo (number) }`.
- `categorias`: lista de `{ chave (string), saida (number), retornado (number), pendente (number) }`.
