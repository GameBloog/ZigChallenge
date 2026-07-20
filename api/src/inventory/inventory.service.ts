import { Injectable, Logger } from '@nestjs/common';
import { InventoryRepository } from './inventory.repository';
import { InventorySession } from './inventory.dto';
import { calculateAccuracy } from './inventory.helpers';

@Injectable()
export class InventoryService {
  private readonly logger = new Logger(InventoryService.name);

  constructor(private readonly repository: InventoryRepository) {}

  list(): InventorySession[] {
    return this.repository.findAll();
  }

  detail(id: string): InventorySession | undefined {
    const session = this.repository.findById(id);
    if (!session) {
      return undefined;
    }
    this.logger.log(
      `Sessão ${session.id} consultada (acurácia ${calculateAccuracy(
        session.conformes,
        session.totalBipado,
      )}%)`,
    );
    return session;
  }
}
