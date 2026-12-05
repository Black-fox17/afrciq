import { Controller, Get, Inject } from '@nestjs/common';
import type { HealthCheckResponse } from '@afrciq/contracts';
import { GetHealthQuery } from '../application/get-health.query.js';

@Controller('health')
export class HealthController {
  constructor(
    @Inject(GetHealthQuery)
    private readonly getHealthQuery: GetHealthQuery,
  ) {}

  @Get()
  public async getHealth(): Promise<HealthCheckResponse> {
    return this.getHealthQuery.execute();
  }
}
