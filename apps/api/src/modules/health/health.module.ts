import { Module } from '@nestjs/common';
import { GetHealthQuery } from './application/get-health.query.js';
import { DATABASE_HEALTH_PROBE_PORT } from './domain/health-status.js';
import { PostgresHealthProbe } from './infrastructure/postgres-health.probe.js';
import { HealthController } from './presentation/health.controller.js';

@Module({
  controllers: [HealthController],
  providers: [
    GetHealthQuery,
    {
      provide: DATABASE_HEALTH_PROBE_PORT,
      useClass: PostgresHealthProbe,
    },
  ],
})
export class HealthModule {}
