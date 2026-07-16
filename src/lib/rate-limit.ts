type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();
const duplicates = new Map<string, number>();

export type RateLimitResult =
  | { allowed: true; remaining: number; resetAt: number }
  | { allowed: false; retryAfter: number; resetAt: number };

export function consumeRateLimit(
  key: string,
  options: { windowSeconds: number; maxRequests: number },
  now = Date.now(),
): RateLimitResult {
  const existing = buckets.get(key);
  const windowMs = options.windowSeconds * 1000;

  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: options.maxRequests - 1, resetAt };
  }

  if (existing.count >= options.maxRequests) {
    return {
      allowed: false,
      retryAfter: Math.ceil((existing.resetAt - now) / 1000),
      resetAt: existing.resetAt,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: options.maxRequests - existing.count,
    resetAt: existing.resetAt,
  };
}

export function hasRecentDuplicateSubmission(
  key: string,
  options: { windowSeconds: number },
  now = Date.now(),
): boolean {
  const previous = duplicates.get(key);
  const windowMs = options.windowSeconds * 1000;

  return Boolean(previous && now - previous < windowMs);
}

export function rememberDuplicateSubmission(key: string, now = Date.now()) {
  duplicates.set(key, now);
}

export function resetRateLimitForTests() {
  buckets.clear();
  duplicates.clear();
}
