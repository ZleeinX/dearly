import { createClient, SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

/** Server-only Supabase client (service role). Returns null if env not set. */
export function supabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  if (!cached) {
    // Kunci baru Supabase (sb_secret_...) bukan JWT, jadi tidak boleh dikirim
    // sebagai Authorization: Bearer. Kirim hanya sebagai header apikey.
    const fetchWithKey: typeof fetch = (input, init = {}) => {
      const headers = new Headers(init.headers);
      if (key.startsWith("sb_")) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    };
    cached = createClient(url, key, { auth: { persistSession: false }, global: { fetch: fetchWithKey } });
  }
  return cached;
}

export function configError() {
  return Response.json(
    { error: "Supabase belum dikonfigurasi. Isi .env.local dari .env.example lalu restart server." },
    { status: 503 }
  );
}
