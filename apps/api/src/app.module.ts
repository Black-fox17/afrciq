import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module.js';
import { ClarityModule } from './modules/clarity/clarity.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { DatabaseModule } from './shared/database/database.module.js';
import { EventBusModule } from './shared/events/event-bus.module.js';

@Module({
  imports: [DatabaseModule, EventBusModule, HealthModule, AuthModule, ClarityModule],
})
export class AppModule {}
