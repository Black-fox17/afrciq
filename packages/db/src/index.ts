export { and, asc, desc, eq, gt, inArray, isNull, lt } from 'drizzle-orm';

export {
  createDatabaseConnection,
  type AfrciqDatabase,
  type DatabaseConfig,
  type DatabaseConnection,
} from './client.js';

export {
  analyticsEvents,
  assessmentSubmissions,
  careerPaths,
  experienceLevelEnum,
  opportunities,
  opportunityTypeEnum,
  schema,
  sessions,
  userRoleEnum,
  users,
} from './schema.js';
