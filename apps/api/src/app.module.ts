import { Module } from '@nestjs/common';
import { HealthModule } from './modules/health/health.module.js';
import { EventBusModule } from './shared/events/event-bus.module.js';

@Module({
  imports: [EventBusModule, HealthModule],
})
export class AppModule {}
