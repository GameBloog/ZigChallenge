import { Module } from '@nestjs/common';
import { InventoryModule } from './inventory/inventory.module';
import { ReconciliationModule } from './reconciliation/reconciliation.module';

@Module({
  imports: [InventoryModule, ReconciliationModule],
})
export class AppModule {}
