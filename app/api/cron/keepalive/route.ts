import { getDb } from "@/lib/db";
import { fail, json } from "@/lib/api";

export const dynamic = "force-dynamic";

/**
 * Daily Vercel cron (vercel.json). The free Supabase plan pauses a project after 7 days
 * without database activity, which would take the site down while nobody visits it.
 * One read and one small cleanup write a day count as activity.
 * When CRON_SECRET is set, Vercel sends it as a Bearer token and other callers get 401.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) return fail(401, "Unauthorized.");
  const db = await getDb();
  const [{ challenges }] = await db.query<{ challenges: number }>("select count(*)::int as challenges from challenges");
  await db.query("delete from rate_limits where window_start < now() - interval '1 day'");
  return json({ ok: true, challenges });
}
