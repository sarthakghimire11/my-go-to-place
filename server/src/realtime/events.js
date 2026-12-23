let io = null;

export const attachIo = (server) => { io = server; };
export const roomFor = (restaurantId) => `restaurant:${restaurantId}`;

/** Sends no personal data: clients refetch through the authorised REST API. */
export const publishTablesChanged = (restaurantId) =>
  io?.to(roomFor(restaurantId)).emit('tables:changed', { restaurantId: String(restaurantId) });
