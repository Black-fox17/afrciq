import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { DatabaseModule } from './shared/database/database.module.js';
import { EventBusModule } from './shared/events/event-bus.module.js';

@Module({
  imports: [DatabaseModule, EventBusModule, HealthModule, AuthModule],
})
export class AppModule {}
