import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { schema } from './schema.js';

export interface DatabaseConfig {
  readonly connectionString: string;
  readonly maxConnections: number;
  readonly ssl: boolean;
}

export type AfrciqDatabase = NodePgDatabase<typeof schema>;

export interface DatabaseConnection {
  readonly pool: Pool;
  readonly db: AfrciqDatabase;
  readonly close: () => Promise<void>;
}

export function createDatabaseConnection(config: DatabaseConfig): DatabaseConnection {
  const pool = new Pool({
    connectionString: config.connectionString,
    max: config.maxConnections,
    ssl: config.ssl ? { rejectUnauthorized: true } : false,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

  const db = drizzle(pool, { schema });

  return {
    pool,
    db,
    close: async () => {
      await pool.end();
    },
  };
}
