import { Inject, Injectable } from '@nestjs/common';
import { SessionIdSchema, UserIdSchema, type UserId } from '@afrciq/contracts';
import { and, eq, gt, isNull, sessions, type DatabaseConnection } from '@afrciq/db';
import { DATABASE_CONNECTION } from '../../../shared/database/database.module.js';
import type {
  CreateSessionInput,
  SessionEntity,
  SessionRepositoryPort,
} from '../domain/auth.types.js';

@Injectable()
export class DrizzleSessionRepository implements SessionRepositoryPort {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly connection: DatabaseConnection | null,
  ) {}

  private requireDb(): DatabaseConnection['db'] {
    if (!this.connection) {
      throw new Error('DATABASE_URL is not configured.');
    }
    return this.connection.db;
  }

  public async create(input: CreateSessionInput): Promise<SessionEntity> {
    const db = this.requireDb();
    const inserted = await db
      .insert(sessions)
      .values({
        userId: input.userId,
        tokenHash: input.tokenHash,
        expiresAt: input.expiresAt,
      })
      .returning();

    const row = inserted[0];
    if (!row) {
      throw new Error('Failed to persist session record.');
    }

    return {
      id: SessionIdSchema.parse(row.id),
      userId: UserIdSchema.parse(row.userId),
      tokenHash: row.tokenHash,
      expiresAt: row.expiresAt,
      revokedAt: row.revokedAt,
      createdAt: row.createdAt,
    };
  }

  public async findActiveByTokenHash(
    tokenHash: string,
    now: Date,
  ): Promise<SessionEntity | null> {
    const db = this.requireDb();
    const rows = await db
      .select()
      .from(sessions)
      .where(
        and(
          eq(sessions.tokenHash, tokenHash),
          isNull(sessions.revokedAt),
          gt(sessions.expiresAt, now),
        ),
      )
      .limit(1);

    const row = rows[0];
    if (!row) {
      return null;
    }

    return {
      id: SessionIdSchema.parse(row.id),
      userId: UserIdSchema.parse(row.userId),
      tokenHash: row.tokenHash,
      expiresAt: row.expiresAt,
      revokedAt: row.revokedAt,
      createdAt: row.createdAt,
    };
  }

  public async revokeByTokenHash(tokenHash: string, revokedAt: Date): Promise<void> {
    const db = this.requireDb();
    await db
      .update(sessions)
      .set({ revokedAt })
      .where(and(eq(sessions.tokenHash, tokenHash), isNull(sessions.revokedAt)));
  }

  public async revokeAllForUser(userId: UserId, revokedAt: Date): Promise<void> {
    const db = this.requireDb();
    await db
      .update(sessions)
      .set({ revokedAt })
      .where(and(eq(sessions.userId, userId), isNull(sessions.revokedAt)));
  }
}
