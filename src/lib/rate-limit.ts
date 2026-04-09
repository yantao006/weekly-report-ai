// IP-based rate limiting (in-memory for MVP; swap for Upstash Redis in production)

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const DAILY_FREE_LIMIT = 3;

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  resetTime: number;
} {
  const now = Date.now();
  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);
  const resetTime = todayEnd.getTime();

  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime });
    return { allowed: true, remaining: DAILY_FREE_LIMIT - 1, resetTime };
  }

  if (record.count >= DAILY_FREE_LIMIT) {
    return { allowed: false, remaining: 0, resetTime: record.resetTime };
  }

  record.count += 1;
  rateLimitMap.set(ip, record);

  return {
    allowed: true,
    remaining: DAILY_FREE_LIMIT - record.count,
    resetTime: record.resetTime,
  };
}

export function getRemainingUses(ip: string): number {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    return DAILY_FREE_LIMIT;
  }

  return Math.max(0, DAILY_FREE_LIMIT - record.count);
}
