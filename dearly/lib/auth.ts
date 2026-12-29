import crypto from "crypto";
import { cookies } from "next/headers";
import { supabaseAdmin } from "./supabase";

export function randomCode(len = 20): string {
  return crypto.randomBytes(len).toString("base64url").slice(0, len);
}

export function hashCode(code: string, salt: string): string {
  return crypto.scryptSync(code, salt, 64).toString("hex");
}

export function makeSecret() {
  const code = randomCode(24);
  const salt = crypto.randomBytes(16).toString("hex");
  return { code, salt, hash: hashCode(code, salt) };
}

export function verifyCode(code: string, salt: string, expectedHash: string): boolean {
  const actual = Buffer.from(hashCode(code, salt), "hex");
  const expected = Buffer.from(expectedHash, "hex");
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

export function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function createSession(inboxId: string) {
  const db = supabaseAdmin();
  if (!db) return;
  const token = randomCode(40);
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);
  await db.from("sessions").insert({
    inbox_id: inboxId,
    token_hash: sha256(token),
    expires_at: expires.toISOString(),
  });
  cookies().set("dearly_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function currentInbox() {
  const db = supabaseAdmin();
  if (!db) return null;
  const token = cookies().get("dearly_session")?.value;
  if (!token) return null;
  const { data: session } = await db
    .from("sessions")
    .select("inbox_id, expires_at")
    .eq("token_hash", sha256(token))
    .maybeSingle();
  if (!session || new Date(session.expires_at) < new Date()) return null;
  const { data: inbox } = await db
    .from("inboxes")
    .select("id, username, display_name, created_at")
    .eq("id", session.inbox_id)
    .maybeSingle();
  return inbox;
}

/** Simple DB-backed rate limit: max N events per bucket per window. */
export async function rateLimited(bucket: string, max: number, windowMinutes: number) {
  const db = supabaseAdmin();
  if (!db) return false;
  const since = new Date(Date.now() - windowMinutes * 60 * 1000).toISOString();
  const { count } = await db
    .from("rate_events")
    .select("id", { count: "exact", head: true })
    .eq("bucket", bucket)
    .gte("created_at", since);
  await db.from("rate_events").insert({ bucket });
  return (count ?? 0) >= max;
}

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}
