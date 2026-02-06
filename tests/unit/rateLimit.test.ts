import { describe, it, expect, beforeEach } from 'vitest';
import { checkRateLimit } from '../../src/services/api/rateLimit';

describe('checkRateLimit', () => {
  beforeEach(() => {
    // Rate limit store is in-memory; we can't reset it per test without exporting a reset.
    // So we use a unique IP per test to avoid collisions.
  });

  it('allows first request', () => {
    const req = new Request('https://example.com', { headers: { 'x-forwarded-for': '1.2.3.4' } });
    const result = checkRateLimit(req);
    expect(result.ok).toBe(true);
  });

  it('returns ok: true when under limit', () => {
    const ip = '10.0.0.' + Math.floor(Math.random() * 256);
    const req = new Request('https://example.com', { headers: { 'x-forwarded-for': ip } });
    for (let i = 0; i < 4; i++) {
      const result = checkRateLimit(req);
      expect(result.ok).toBe(true);
    }
  });
});
