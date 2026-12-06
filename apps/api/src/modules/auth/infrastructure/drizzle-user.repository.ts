import { Inject, Injectable } from '@nestjs/common';
import { UserIdSchema, type UserId } from '@afrciq/contracts';
import { eq, users, type DatabaseConnection } from '@afrciq/db';
import { DATABASE_CONNECTION } from '../../../shared/database/database.module.js';
import type {
  CreateUserInput,
  UserEntity,
  UserRepositoryPort,
} from '../domain/auth.types.js';

@Injectable()
export class DrizzleUserRepository implements UserRepositoryPort {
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

  public async findByEmail(email: string): Promise<UserEntity | null> {
    const db = this.requireDb();
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    const row = rows[0];
    if (!row) {
      return null;
    }

    return {
      id: UserIdSchema.parse(row.id),
      fullName: row.fullName,
      email: row.email,
      passwordHash: row.passwordHash,
      role: row.role,
      isActive: row.isActive,
      createdAt: row.createdAt,
    };
  }

  public async findById(id: UserId): Promise<UserEntity | null> {
    const db = this.requireDb();
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    const row = rows[0];
    if (!row) {
      return null;
    }

    return {
      id: UserIdSchema.parse(row.id),
      fullName: row.fullName,
      email: row.email,
      passwordHash: row.passwordHash,
      role: row.role,
      isActive: row.isActive,
      createdAt: row.createdAt,
    };
  }

  public async create(input: CreateUserInput): Promise<UserEntity> {
    const db = this.requireDb();
    const inserted = await db
      .insert(users)
      .values({
        fullName: input.fullName,
        email: input.email,
        passwordHash: input.passwordHash,
        role: input.role,
      })
      .returning();

    const row = inserted[0];
    if (!row) {
      throw new Error('Failed to persist user record.');
    }

    return {
      id: UserIdSchema.parse(row.id),
      fullName: row.fullName,
      email: row.email,
      passwordHash: row.passwordHash,
      role: row.role,
      isActive: row.isActive,
      createdAt: row.createdAt,
    };
  }
}
