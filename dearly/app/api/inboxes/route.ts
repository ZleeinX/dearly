import { NextResponse } from "next/server";
import { supabaseAdmin, configError } from "@/lib/supabase";
import { makeSecret, createSession, rateLimited, clientIp, randomCode } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const db = supabaseAdmin();
  if (!db) return configError();
  if (await rateLimited(`create:${clientIp(req)}`, 10, 60))
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi nanti." }, { status: 429 });

  const body = await req.json().catch(() => ({}));
  let username = String(body.username || "").trim().toLowerCase();
  if (!username) username = "dear-" + randomCode(8).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!/^[a-z0-9-]{3,30}$/.test(username))
    return NextResponse.json({ error: "Username 3-30 karakter: huruf kecil, angka, tanda hubung." }, { status: 400 });

  const access = makeSecret();
  const recovery = makeSecret();
  const { data, error } = await db.from("inboxes").insert({
    username,
    display_name: String(body.displayName || "").slice(0, 60) || null,
    access_code_hash: access.hash,
    access_code_salt: access.salt,
    recovery_code_hash: recovery.hash,
    recovery_code_salt: recovery.salt,
  }).select("id, username").single();

  if (error) {
    const msg = error.code === "23505" ? "Username sudah dipakai." : "Gagal membuat inbox.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
  await createSession(data.id);
  // Kode hanya ditampilkan SEKALI di respons ini; server hanya menyimpan hash.
  return NextResponse.json({ username: data.username, accessCode: access.code, recoveryCode: recovery.code });
}
