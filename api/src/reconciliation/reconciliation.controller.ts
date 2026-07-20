import { Controller, Get } from '@nestjs/common';
import { ReconciliationService } from './reconciliation.service';
import { ReconciliationSummary } from './reconciliation.helpers';

@Controller('reconciliation')
export class ReconciliationController {
  constructor(private readonly service: ReconciliationService) {}

  @Get('summary')
  summary(): ReconciliationSummary {
    return this.service.summary();
  }
}
