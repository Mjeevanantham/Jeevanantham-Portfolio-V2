/**
 * Push subscription storage and types. FCM Web Push subscriptions are saved to Supabase.
 * Use Firebase Admin SDK in a serverless function to send notifications when a new post is published.
 */

export interface PushSubscriptionRow {
  id?: string;
  endpoint: string;
  keys_p256dh: string;
  keys_auth: string;
  user_agent?: string;
  created_at?: string;
}
