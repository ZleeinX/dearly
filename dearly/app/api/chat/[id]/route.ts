import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";
import { currentInbox, rateLimited, clientIp } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function getConv(db: any, token: string) {
  const { data } = await db.from("conversations").select("*").eq("token", token).maybeSingle();
  return data;
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const db = supabaseAdmin();
  if (!db) return configError();
  const conv = await getConv(db, params.id);
  if (!conv) return NextResponse.json({ error: "Percakapan tidak ditemukan." }, { status: 404 });
  const { data: messages } = await db.from("messages").select("*")
    .eq("conversation_id", conv.id).order("created_at");
  const inbox = await currentInbox();
  return NextResponse.json({ messages: messages ?? [], isOwner: inbox?.id === conv.inbox_id });
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const db = supabaseAdmin();
  if (!db) return configError();
  if (await rateLimited(`chat:${clientIp(req)}`, 60, 60))
    return NextResponse.json({ error: "Terlalu banyak pesan." }, { status: 429 });
  const conv = await getConv(db, params.id);
  if (!conv) return NextResponse.json({ error: "Percakapan tidak ditemukan." }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  const text = String(body.body || "").trim();
  if (!text || text.length > 2000)
    return NextResponse.json({ error: "Pesan wajib diisi." }, { status: 400 });
  const inbox = await currentInbox();
  const sender = inbox?.id === conv.inbox_id ? "owner" : "guest";
  const { error } = await db.from("messages").insert({ conversation_id: conv.id, sender, body: text });
  if (error) return NextResponse.json({ error: "Gagal mengirim." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
