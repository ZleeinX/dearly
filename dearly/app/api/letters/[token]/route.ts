import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { token: string } }) {
  const db = supabaseAdmin();
  if (!db) return configError();
  const { data } = await db.from("letters").select("*").eq("token", params.token).maybeSingle();
  if (!data) return NextResponse.json({ error: "Surat tidak ditemukan." }, { status: 404 });
  if (data.reveal_at && new Date(data.reveal_at) > new Date())
    return NextResponse.json({ sealed: true, revealAt: data.reveal_at, recipientName: data.recipient_name });
  return NextResponse.json({ letter: data });
}
