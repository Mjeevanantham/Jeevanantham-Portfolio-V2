import { Resend } from 'resend';

const apiKey = import.meta.env.RESEND_API_KEY;
const fromEmail = import.meta.env.FROM_EMAIL ?? 'onboarding@resend.dev';
const adminEmail = import.meta.env.ADMIN_EMAIL;

const resend = apiKey ? new Resend(apiKey) : null;

export interface SendContactEmailsParams {
  name: string;
  email: string;
  message: string;
}

/**
 * Sends "thank you" to the user and "new submission" to the admin.
 */
export async function sendContactEmails({ name, email, message }: SendContactEmailsParams): Promise<void> {
  if (!resend) throw new Error('Missing RESEND_API_KEY');
  await Promise.all([
    resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'Thanks for reaching out — Jeevanantham',
      text: `Hi ${name},\n\nThanks for your message. I'll get back to you soon.\n\nBest,\nJeevanantham`,
    }),
    adminEmail
      ? resend.emails.send({
        from: fromEmail,
        to: adminEmail,
        subject: `New contact: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      })
      : Promise.resolve(),
  ]);
}
