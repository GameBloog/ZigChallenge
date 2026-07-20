import { Injectable } from '@nestjs/common';
import { INVENTORY_SESSIONS } from '../shared/seed';
import { InventorySession } from './inventory.dto';

@Injectable()
export class InventoryRepository {
  findAll(): InventorySession[] {
    return INVENTORY_SESSIONS;
  }

  findById(id: string): InventorySession | undefined {
    return INVENTORY_SESSIONS.find((session) => session.id === id);
  }
}
