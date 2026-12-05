import { Inject, Injectable } from '@nestjs/common';
import type { HealthCheckResponse } from '@afrciq/contracts';
import {
  DATABASE_HEALTH_PROBE_PORT,
  type DatabaseHealthProbePort,
} from '../domain/health-status.js';

@Injectable()
export class GetHealthQuery {
  constructor(
    @Inject(DATABASE_HEALTH_PROBE_PORT)
    private readonly dbProbe: DatabaseHealthProbePort,
  ) {}

  public async execute(): Promise<HealthCheckResponse> {
    const database = await this.dbProbe.check();
    return {
      status: 'ok',
      service: 'afrciq-api',
      timestamp: new Date().toISOString(),
      database,
    };
  }
}
