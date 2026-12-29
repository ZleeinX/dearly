import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";
import { rateLimited, clientIp, randomCode } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const db = supabaseAdmin();
  if (!db) return configError();
  if (await rateLimited(`letter:${clientIp(req)}`, 20, 60))
    return NextResponse.json({ error: "Terlalu banyak surat. Coba lagi nanti." }, { status: 429 });
  const b = await req.json().catch(() => ({}));
  const recipient = String(b.recipientName || "").trim();
  const title = String(b.title || "").trim();
  const content = String(b.content || "").trim();
  if (!recipient || !title || !content || content.length > 10000)
    return NextResponse.json({ error: "Nama penerima, judul, dan isi surat wajib diisi." }, { status: 400 });
  const token = randomCode(24);
  const { error } = await db.from("letters").insert({
    token,
    recipient_name: recipient.slice(0, 80),
    recipient_username: String(b.recipientUsername || "").trim().toLowerCase() || null,
    sender_name: String(b.senderName || "").slice(0, 80) || null,
    title: title.slice(0, 140),
    content,
    theme: ["rose", "cream", "burgundy", "blush"].includes(b.theme) ? b.theme : "rose",
    song_url: String(b.songUrl || "").slice(0, 500) || null,
    reveal_at: b.revealAt || null,
  });
  if (error) { console.error("letters insert error:", error); return NextResponse.json({ error: "Gagal menyimpan surat." }, { status: 500 }); }
  return NextResponse.json({ token });
}
