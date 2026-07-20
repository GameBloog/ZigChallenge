import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { InventorySession } from './inventory.dto';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly service: InventoryService) {}

  @Get('sessions')
  list(): InventorySession[] {
    return this.service.list();
  }

  @Get('sessions/:id')
  detail(@Param('id') id: string): InventorySession {
    const session = this.service.detail(id);
    if (!session) {
      throw new NotFoundException('Sessão não encontrada');
    }
    return session;
  }
}
