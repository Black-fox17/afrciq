import { Injectable } from '@nestjs/common';
import type {
  DatabaseHealthProbePort,
  DatabaseHealthState,
} from '../domain/health-status.js';

@Injectable()
export class PostgresHealthProbe implements DatabaseHealthProbePort {
  public async check(): Promise<DatabaseHealthState> {
    const hasDatabaseUrl = Boolean(process.env['DATABASE_URL']);
    return Promise.resolve(hasDatabaseUrl ? 'connected' : 'unconfigured');
  }
}
