import { describe, it, expect } from 'vitest';
import { z } from 'zod';

const ContactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Invalid email'),
  message: z.string().min(1, 'Message is required').max(5000),
});

describe('ContactSchema', () => {
  it('accepts valid payload', () => {
    const data = { name: 'Jane', email: 'jane@example.com', message: 'Hello' };
    expect(ContactSchema.safeParse(data).success).toBe(true);
  });

  it('rejects empty name', () => {
    const data = { name: '', email: 'j@x.com', message: 'Hi' };
    expect(ContactSchema.safeParse(data).success).toBe(false);
  });

  it('rejects invalid email', () => {
    const data = { name: 'Jane', email: 'not-an-email', message: 'Hi' };
    expect(ContactSchema.safeParse(data).success).toBe(false);
  });

  it('rejects empty message', () => {
    const data = { name: 'Jane', email: 'j@x.com', message: '' };
    expect(ContactSchema.safeParse(data).success).toBe(false);
  });
});
