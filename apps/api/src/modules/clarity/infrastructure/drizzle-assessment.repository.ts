import { Inject, Injectable } from '@nestjs/common';
import { z } from 'zod';
import {
  AssessmentIdSchema,
  CareerRecommendationSchema,
  parseWithSchema,
  UserIdSchema,
  type UserId,
} from '@afrciq/contracts';
import { assessmentSubmissions, desc, eq, type DatabaseConnection } from '@afrciq/db';
import { DATABASE_CONNECTION } from '../../../shared/database/database.module.js';
import type {
  AssessmentRecord,
  AssessmentRepositoryPort,
  CreateAssessmentInput,
} from '../domain/clarity.types.js';

const RecommendationsListSchema = z.array(CareerRecommendationSchema);

@Injectable()
export class DrizzleAssessmentRepository implements AssessmentRepositoryPort {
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

  public async create(input: CreateAssessmentInput): Promise<AssessmentRecord> {
    const db = this.requireDb();
    const inserted = await db
      .insert(assessmentSubmissions)
      .values({
        userId: input.userId,
        engineVersion: input.engineVersion,
        answersJson: JSON.stringify(input.answers),
        recommendationsJson: JSON.stringify(input.recommendations),
      })
      .returning();

    const row = inserted[0];
    if (!row) {
      throw new Error('Failed to persist assessment submission.');
    }

    return {
      id: AssessmentIdSchema.parse(row.id),
      userId: UserIdSchema.parse(row.userId),
      engineVersion: row.engineVersion,
      recommendations: input.recommendations,
      createdAt: row.createdAt,
    };
  }

  public async findLatestByUserId(userId: UserId): Promise<AssessmentRecord | null> {
    const db = this.requireDb();
    const rows = await db
      .select()
      .from(assessmentSubmissions)
      .where(eq(assessmentSubmissions.userId, userId))
      .orderBy(desc(assessmentSubmissions.createdAt))
      .limit(1);

    const row = rows[0];
    if (!row) {
      return null;
    }

    const parsedRecommendations = parseWithSchema(
      RecommendationsListSchema,
      JSON.parse(row.recommendationsJson),
    );
    if (!parsedRecommendations.ok) {
      throw new Error('Stored assessment recommendations failed schema validation.');
    }

    return {
      id: AssessmentIdSchema.parse(row.id),
      userId: UserIdSchema.parse(row.userId),
      engineVersion: row.engineVersion,
      recommendations: parsedRecommendations.value,
      createdAt: row.createdAt,
    };
  }
}
