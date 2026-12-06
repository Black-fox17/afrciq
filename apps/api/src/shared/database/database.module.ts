import { Global, Inject, Module, type OnModuleDestroy } from '@nestjs/common';
import {
  createDatabaseConnection,
  type DatabaseConnection,
} from '@afrciq/db';
import { loadApiEnvConfig } from '../config/env.config.js';

export const DATABASE_CONNECTION = Symbol('DATABASE_CONNECTION');

@Global()
@Module({
  providers: [
    {
      provide: DATABASE_CONNECTION,
      useFactory: (): DatabaseConnection | null => {
        const env = loadApiEnvConfig();
        if (!env.DATABASE_URL) {
          return null;
        }
        return createDatabaseConnection({
          connectionString: env.DATABASE_URL,
          maxConnections: env.DATABASE_POOL_MAX,
          ssl: env.DATABASE_SSL,
        });
      },
    },
  ],
  exports: [DATABASE_CONNECTION],
})
export class DatabaseModule implements OnModuleDestroy {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly connection: DatabaseConnection | null,
  ) {}

  public async onModuleDestroy(): Promise<void> {
    if (this.connection) {
      await this.connection.close();
    }
  }
}
