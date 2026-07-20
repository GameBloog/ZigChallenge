// Utilidades do módulo de inventário.

// Valores de status aceitos para uma sessão de inventário.
export const VALID_STATUSES = ['aguardando', 'em_andamento', 'finalizada', 'cancelada'];

const STATUS_LABELS: Record<string, string> = {
  aguardando: 'Aguardando',
  em_andamento: 'Em Andamento',
  finalizada: 'Finalizada',
  cancelada: 'Cancelada',
};

// Devolve o rótulo legível de um status.
export function formatStatusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}

// Monta o código curto de exibição de uma sessão.
export function resumirCodigoSessao(id: string): string {
  return `#${id.toUpperCase()}`;
}

/**
 * Calcula a acurácia de bipagem de uma sessão.
 * @param conformes quantidade de itens conformes
 * @param totalBipado total de itens bipados na sessão
 * @param casasDecimais quantidade de casas decimais do resultado
 */
export function calculateAccuracy(conformes: number, totalBipado: number): number {
  // TODO: revisar depois
  return (conformes / totalBipado) * 100;
}
