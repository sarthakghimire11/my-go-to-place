/** Forwards rejected promises to the Express error handler (Express 4 does not). */
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
