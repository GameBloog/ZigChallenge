// Massa de dados fixa do sistema. Carregada em memória na inicialização.
// Os valores são estáticos e não dependem da data ou hora de execução.

export interface InventorySessionRecord {
  id: string;
  status: string;
  statusBipagem: string;
  conformes: number;
  totalEsperado: number;
  totalBipado: number;
}

export interface CardDetail {
  tipo: string;
  enviados: number;
  retornados: number;
  saldo: number;
}

export interface CategoryAggregate {
  chave: string;
  saida: number;
  retornado: number;
  pendente: number;
}

export interface ReconciliationScenario {
  evento: string;
  status: string;
  cartoes: CardDetail[];
  outrasCategorias: CategoryAggregate[];
}

// Sessões de inventário do último ciclo de eventos.
export const INVENTORY_SESSIONS: InventorySessionRecord[] = [
  { id: 'S01', status: 'aguardando', statusBipagem: 'nao_iniciada', conformes: 0, totalEsperado: 100, totalBipado: 0 },
  { id: 'S02', status: 'aguardando', statusBipagem: 'nao_iniciada', conformes: 0, totalEsperado: 0, totalBipado: 0 },
  { id: 'S03', status: 'em_andamento', statusBipagem: 'parcial', conformes: 40, totalEsperado: 100, totalBipado: 50 },
  { id: 'S04', status: 'em_andamento', statusBipagem: 'parcial', conformes: 45, totalEsperado: 60, totalBipado: 50 },
  { id: 'S05', status: 'em_andamento', statusBipagem: 'completa', conformes: 90, totalEsperado: 100, totalBipado: 100 },
  { id: 'S06', status: 'finalizada', statusBipagem: 'completa', conformes: 95, totalEsperado: 100, totalBipado: 100 },
  { id: 'S07', status: 'finalizada', statusBipagem: 'completa', conformes: 150, totalEsperado: 150, totalBipado: 170 },
  { id: 'S08', status: 'finalizada', statusBipagem: 'parcial', conformes: 200, totalEsperado: 300, totalBipado: 250 },
  { id: 'S09', status: 'cancelada', statusBipagem: 'nao_iniciada', conformes: 0, totalEsperado: 80, totalBipado: 0 },
  { id: 'S10', status: 'cancelada', statusBipagem: 'parcial', conformes: 10, totalEsperado: 40, totalBipado: 25 },
];

// Cenários de reconciliação por evento. O agregado da chave "cartoes" é
// derivado a partir de cartoes[] no módulo de reconciliação; aqui ficam apenas
// os detalhes e as demais categorias já apuradas.
export const RECONCILIATION_SCENARIOS: ReconciliationScenario[] = [
  {
    evento: 'evento-alpha',
    status: 'finalizada',
    cartoes: [
      { tipo: 'pulseira', enviados: 500, retornados: 480, saldo: 20 },
      { tipo: 'cartao_avulso', enviados: 200, retornados: 190, saldo: 10 },
    ],
    outrasCategorias: [{ chave: 'estorno', saida: 50, retornado: 45, pendente: 5 }],
  },
  {
    evento: 'evento-beta',
    status: 'finalizada',
    cartoes: [
      { tipo: 'cartao_vip', enviados: 300, retornados: 285, saldo: 15 },
      { tipo: 'ficha', enviados: 400, retornados: 360, saldo: 40 },
    ],
    outrasCategorias: [{ chave: 'reembolso', saida: 60, retornado: 55, pendente: 5 }],
  },
  {
    evento: 'evento-gamma',
    status: 'em_andamento',
    cartoes: [
      { tipo: 'pulseira_nfc', enviados: 250, retornados: 240, saldo: 10 },
      { tipo: 'cartao_avulso', enviados: 120, retornados: 100, saldo: 20 },
    ],
    outrasCategorias: [{ chave: 'estorno', saida: 30, retornado: 28, pendente: 2 }],
  },
];
