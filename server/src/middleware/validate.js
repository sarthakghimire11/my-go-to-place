import { badRequest } from '../utils/AppError.js';

/**
 * Validates and *replaces* request data. Zod drops unknown keys, so a client
 * cannot smuggle in fields such as `role` or `owner` (mass assignment).
 */
export const validate = (schemas) => (req, res, next) => {
  for (const part of ['params', 'query', 'body']) {
    if (!schemas[part]) continue;
    const result = schemas[part].safeParse(req[part] ?? {});
    if (!result.success) {
      const details = result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
      return next(badRequest(details[0].message, details));
    }
    req[part] = result.data;
  }
  return next();
};
