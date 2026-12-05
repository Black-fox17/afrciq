export type DatabaseHealthState = 'connected' | 'unconfigured';

export interface DatabaseHealthProbePort {
  check(): Promise<DatabaseHealthState>;
}

export const DATABASE_HEALTH_PROBE_PORT = Symbol('DATABASE_HEALTH_PROBE_PORT');
