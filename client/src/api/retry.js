const RETRY_STATUS = new Set([502, 503, 504]);
const MAX_RETRIES = 2;

/** Only reads are retried: repeating a write could create it twice. */
export function addRetry(client) {
  client.interceptors.response.use(undefined, async (error) => {
    const { config, response } = error;
    const temporary = !response || RETRY_STATUS.has(response.status);
    const attempt = config?.retryCount ?? 0;
    if (!config || config.method !== 'get' || !temporary || attempt >= MAX_RETRIES) throw error;
    config.retryCount = attempt + 1;
    await new Promise((resolve) => setTimeout(resolve, 600 * 2 ** attempt));
    return client(config);
  });
}
