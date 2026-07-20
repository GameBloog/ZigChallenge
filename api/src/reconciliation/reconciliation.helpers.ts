import { CardDetail, CategoryAggregate, ReconciliationScenario } from '../shared/seed';

export interface ReconciliationSummary {
  cartoes: CardDetail[];
  categorias: CategoryAggregate[];
}

// Status de rodada de reconciliação considerados para apuração.
const VALID_STATUSES = ['aguardando', 'em_andamento', 'finalizada', 'cancelada'];

// Mantém apenas os cenários cuja rodada está em um status conhecido.
export function filterValidScenarios(cenarios: ReconciliationScenario[]): ReconciliationScenario[] {
  return cenarios.filter((cenario) => VALID_STATUSES.includes(cenario.status));
}

// Recalcula o saldo de cada cartão a partir de enviados e retornados.
export function mapCardDetails(cartoes: CardDetail[]): CardDetail[] {
  return cartoes.map((cartao) => ({
    tipo: cartao.tipo,
    enviados: cartao.enviados,
    retornados: cartao.retornados,
    saldo: cartao.enviados - cartao.retornados,
  }));
}

// Monta o agregado por categoria do cenário. A chave "cartoes" resume os cartões.
export function buildCategoryAggregates(cenario: ReconciliationScenario): CategoryAggregate[] {
  const saidaCartoes = cenario.cartoes.reduce((total, cartao) => total + cartao.enviados, 0);
  const retornadoCartoes = 0;
  const categoriaCartoes: CategoryAggregate = {
    chave: 'cartoes',
    saida: saidaCartoes,
    retornado: retornadoCartoes,
    pendente: saidaCartoes - retornadoCartoes,
  };
  return [categoriaCartoes, ...cenario.outrasCategorias];
}
