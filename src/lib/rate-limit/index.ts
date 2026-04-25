interface RateLimitEntry { count: number; resetAt: number; }
const store = new Map<string, RateLimitEntry>();

export const RATE_LIMITS = {
  auth: { limit: 10, windowMs: 60 * 1000 },
  api: { limit: 60, windowMs: 60 * 1000 },
  webhook: { limit: 100, windowMs: 60 * 1000 },
  ical: { limit: 10, windowMs: 60 * 1000 },
} as const;

export type RateLimitType = keyof typeof RATE_LIMITS;

export function checkRateLimit(key: string, type: RateLimitType): { allowed: boolean; remaining: number; resetAt: number } {
  const { limit, windowMs } = RATE_LIMITS[type];
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now > entry.resetAt) {
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }
  if (entry.count >= limit) return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  entry.count++;
  return { allowed: true, remaining: limit - entry.count, resetAt: entry.resetAt };
}

export function getRateLimitHeaders(result: ReturnType<typeof checkRateLimit>): Record<string, string> {
  return { "X-RateLimit-Remaining": result.remaining.toString(), "X-RateLimit-Reset": result.resetAt.toString() };
}

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store.entries()) { if (now > entry.resetAt) store.delete(key); }
}, 60 * 1000);