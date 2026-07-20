import { formatStatusLabel, resumirCodigoSessao } from '../inventory.helpers';

describe('inventory helpers de formatação', () => {
  it('formata o rótulo de um status conhecido', () => {
    expect(formatStatusLabel('em_andamento')).toBe('Em Andamento');
  });

  it('devolve o próprio valor quando o status é desconhecido', () => {
    expect(formatStatusLabel('arquivada')).toBe('arquivada');
  });

  it('monta o código de exibição da sessão em maiúsculas', () => {
    expect(resumirCodigoSessao('s01')).toBe('#S01');
  });
});
