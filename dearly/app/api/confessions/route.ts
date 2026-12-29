import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";
import { rateLimited, clientIp } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const db = supabaseAdmin();
  if (!db) return configError();
  if (await rateLimited(`confess:${clientIp(req)}`, 20, 60))
    return NextResponse.json({ error: "Terlalu banyak pesan. Coba lagi nanti." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const username = String(body.username || "").trim().toLowerCase();
  const text = String(body.body || "").trim();
  if (!text || text.length > 2000)
    return NextResponse.json({ error: "Pesan wajib diisi, maksimal 2000 karakter." }, { status: 400 });
  const { data: inbox } = await db.from("inboxes").select("id").eq("username", username).maybeSingle();
  if (!inbox) return NextResponse.json({ error: "Inbox tujuan tidak ditemukan." }, { status: 404 });
  const { error } = await db.from("confessions").insert({
    inbox_id: inbox.id, body: text, emotion: String(body.emotion || "").slice(0, 40) || null,
  });
  if (error) return NextResponse.json({ error: "Gagal mengirim." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
