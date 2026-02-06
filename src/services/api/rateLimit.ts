/** In-memory rate limit: 5 requests per IP per hour. Not shared across serverless instances. */
const windowMs = 60 * 60 * 1000;
const maxPerWindow = 5;
const store = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const real = request.headers.get('x-real-ip');
  if (real) return real;
  return 'unknown';
}

function prune(timestamps: number[], now: number): number[] {
  return timestamps.filter((t) => now - t < windowMs);
}

export function checkRateLimit(request: Request): { ok: true } | { ok: false; retryAfter: number } {
  const ip = getClientIp(request);
  const now = Date.now();
  let timestamps = store.get(ip) ?? [];
  timestamps = prune(timestamps, now);
  if (timestamps.length >= maxPerWindow) {
    const oldest = Math.min(...timestamps);
    return { ok: false, retryAfter: Math.ceil((oldest + windowMs - now) / 1000) };
  }
  timestamps.push(now);
  store.set(ip, timestamps);
  return { ok: true };
}
