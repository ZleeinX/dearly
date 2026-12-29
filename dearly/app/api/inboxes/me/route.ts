import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";
import { currentInbox } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = supabaseAdmin();
  if (!db) return configError();
  const inbox = await currentInbox();
  if (!inbox) return NextResponse.json({ error: "Belum masuk." }, { status: 401 });
  const { data: confessions } = await db.from("confessions").select("*")
    .eq("inbox_id", inbox.id).order("created_at", { ascending: false });
  const { data: letters } = await db.from("letters")
    .select("token, recipient_name, sender_name, title, theme, created_at")
    .eq("recipient_username", inbox.username).order("created_at", { ascending: false });
  return NextResponse.json({ inbox, confessions: confessions ?? [], letters: letters ?? [] });
}

// Aksi inbox: read / archive / delete / report / reply (buat conversation)
export async function POST(req: Request) {
  const db = supabaseAdmin();
  if (!db) return configError();
  const inbox = await currentInbox();
  if (!inbox) return NextResponse.json({ error: "Belum masuk." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const { action, confessionId } = body;
  const { data: confession } = await db.from("confessions").select("*")
    .eq("id", confessionId).eq("inbox_id", inbox.id).maybeSingle();
  if (!confession) return NextResponse.json({ error: "Pesan tidak ditemukan." }, { status: 404 });

  if (action === "read") await db.from("confessions").update({ is_read: true }).eq("id", confessionId);
  else if (action === "archive") await db.from("confessions").update({ is_archived: true, is_read: true }).eq("id", confessionId);
  else if (action === "delete") await db.from("confessions").delete().eq("id", confessionId);
  else if (action === "report") await db.from("reports").insert({ confession_id: confessionId, reason: String(body.reason || "").slice(0, 300) });
  else if (action === "reply") {
    const { randomCode } = await import("@/lib/auth");
    const token = randomCode(24);
    const { data: conv, error } = await db.from("conversations")
      .insert({ token, confession_id: confessionId, inbox_id: inbox.id }).select("token").single();
    if (error) return NextResponse.json({ error: "Gagal membuat percakapan." }, { status: 500 });
    if (body.message) {
      const { data: c } = await db.from("conversations").select("id").eq("token", conv.token).single();
      if (c) await db.from("messages").insert({ conversation_id: c.id, sender: "owner", body: String(body.message).slice(0, 2000) });
    }
    return NextResponse.json({ chatToken: conv.token });
  } else return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });

  return NextResponse.json({ ok: true });
}
