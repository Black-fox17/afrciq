import {
  boolean,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', ['USER', 'ADMIN']);

export const experienceLevelEnum = pgEnum('experience_level', [
  'STUDENT',
  'EARLY_CAREER',
  'CAREER_SWITCHER',
  'GROWTH_DRIVEN',
]);

export const opportunityTypeEnum = pgEnum('opportunity_type', [
  'JOB',
  'INTERNSHIP',
  'ENTRY_LEVEL',
]);

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    fullName: varchar('full_name', { length: 160 }).notNull(),
    role: userRoleEnum('role').notNull().default('USER'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('idx_users_role').on(table.role)],
);

export const careerPaths = pgTable(
  'career_paths',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    slug: varchar('slug', { length: 120 }).notNull().unique(),
    title: varchar('title', { length: 160 }).notNull(),
    summary: text('summary').notNull(),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('idx_career_paths_active').on(table.isActive)],
);

export const opportunities = pgTable(
  'opportunities',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    careerPathId: uuid('career_path_id')
      .notNull()
      .references(() => careerPaths.id, { onDelete: 'restrict' }),
    title: varchar('title', { length: 200 }).notNull(),
    organization: varchar('organization', { length: 160 }).notNull(),
    location: varchar('location', { length: 160 }).notNull(),
    opportunityType: opportunityTypeEnum('opportunity_type').notNull(),
    applicationUrl: text('application_url').notNull(),
    isPublished: boolean('is_published').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('idx_opportunities_career_path_published').on(
      table.careerPathId,
      table.isPublished,
      table.createdAt,
    ),
  ],
);

export const analyticsEvents = pgTable(
  'analytics_events',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    eventName: varchar('event_name', { length: 100 }).notNull(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
    occurredAt: timestamp('occurred_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('idx_analytics_events_name_time').on(table.eventName, table.occurredAt)],
);

export const sessions = pgTable(
  'sessions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    tokenHash: varchar('token_hash', { length: 64 }).notNull().unique(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('idx_sessions_user_id').on(table.userId),
    index('idx_sessions_expires_at').on(table.expiresAt),
  ],
);

export const assessmentSubmissions = pgTable(
  'assessment_submissions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    engineVersion: varchar('engine_version', { length: 64 }).notNull(),
    answersJson: text('answers_json').notNull(),
    recommendationsJson: text('recommendations_json').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('idx_assessment_submissions_user_time').on(table.userId, table.createdAt)],
);

export const schema = {
  users,
  sessions,
  careerPaths,
  opportunities,
  analyticsEvents,
  assessmentSubmissions,
};
