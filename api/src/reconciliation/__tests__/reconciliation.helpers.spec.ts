import { mapCardDetails } from '../reconciliation.helpers';
import { CardDetail } from '../../shared/seed';

describe('reconciliation helpers de cartões', () => {
  const cartoes: CardDetail[] = [
    { tipo: 'pulseira', enviados: 500, retornados: 480, saldo: 0 },
    { tipo: 'cartao_avulso', enviados: 200, retornados: 190, saldo: 0 },
  ];

  it('calcula o saldo como enviados menos retornados', () => {
    const [primeiro] = mapCardDetails(cartoes);
    expect(primeiro.saldo).toBe(20);
  });

  it('preserva tipo, enviados e retornados de cada cartão', () => {
    const [, segundo] = mapCardDetails(cartoes);
    expect(segundo).toEqual({ tipo: 'cartao_avulso', enviados: 200, retornados: 190, saldo: 10 });
  });

  it('mantém a mesma quantidade de itens da entrada', () => {
    expect(mapCardDetails(cartoes)).toHaveLength(2);
  });
});
