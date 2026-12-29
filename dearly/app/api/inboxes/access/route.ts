import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";
import { verifyCode, createSession, rateLimited, clientIp } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const db = supabaseAdmin();
  if (!db) return configError();
  const body = await req.json().catch(() => ({}));
  const username = String(body.username || "").trim().toLowerCase();
  const code = String(body.code || "");
  if (await rateLimited(`access:${clientIp(req)}:${username}`, 10, 15))
    return NextResponse.json({ error: "Terlalu banyak percobaan masuk. Tunggu 15 menit." }, { status: 429 });

  const { data: inbox } = await db.from("inboxes").select("*").eq("username", username).maybeSingle();
  const okAccess = inbox && verifyCode(code, inbox.access_code_salt, inbox.access_code_hash);
  const okRecovery = inbox && verifyCode(code, inbox.recovery_code_salt, inbox.recovery_code_hash);
  if (!inbox || (!okAccess && !okRecovery))
    return NextResponse.json({ error: "Username atau kode salah." }, { status: 401 });

  await createSession(inbox.id);
  return NextResponse.json({ username: inbox.username });
}
