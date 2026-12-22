export function paginate({ page = 1, limit = 24 }) {
  return { skip: (page - 1) * limit, limit, page };
}

/** Fetching one extra row tells us if there is a next page without a count query. */
export function toPage(rows, { page, limit }) {
  return { items: rows.slice(0, limit), page, hasMore: rows.length > limit };
}

export const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
