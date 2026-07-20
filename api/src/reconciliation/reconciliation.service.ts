import { Injectable } from '@nestjs/common';
import { RECONCILIATION_SCENARIOS } from '../shared/seed';
import {
  ReconciliationSummary,
  buildCategoryAggregates,
  filterValidScenarios,
  mapCardDetails,
} from './reconciliation.helpers';

@Injectable()
export class ReconciliationService {
  summary(): ReconciliationSummary {
    const cenario = filterValidScenarios(RECONCILIATION_SCENARIOS).find(
      (item) => item.evento === 'evento-alpha',
    );
    if (!cenario) {
      throw new Error('Cenário de reconciliação indisponível');
    }
    return {
      cartoes: mapCardDetails(cenario.cartoes),
      categorias: buildCategoryAggregates(cenario),
    };
  }
}
