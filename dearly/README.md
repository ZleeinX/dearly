# Dearly ♡

> Some feelings are too beautiful to stay unspoken.

Platform anonymous confession & digital love letter. Tanpa registrasi email/password — inbox pribadi memakai kode unik.
Dibuat oleh **Ahmad Arkan** ([@zleeinx](https://www.instagram.com/zleeinx/)).
Donasi: [saweria.co/zxdb](https://saweria.co/zxdb) atau QRIS di footer website.

## Stack
Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (PostgreSQL) + Framer Motion + Lucide React.
Semua layanan free-tier: Supabase Free, Vercel Hobby, GitHub Free.

## Fitur
- Buat inbox tanpa login: username unik + kode akses pribadi + kode recovery (ditampilkan sekali, disimpan hanya sebagai hash scrypt + salt)
- Link publik `/u/[username]` dan `/confess/[username]`
- Anonymous confession + pilihan emosi + rate limit
- Inbox pribadi: unread, arsip, hapus, report, balas anonim (anonymous chat `/chat/[id]`)
- Love letter: tema, preview, song URL, Letter From The Future (reveal date), link unik `/letter/[token]`, share WhatsApp, amplop digital beranimasi
- Coming soon (ditandai jujur di UI): Public Love Wall, Secret Admirer reveal, Memory Attachments

## Cara menjalankan lokal (dari nol)

1. Install Node.js 18+ dari https://nodejs.org
2. Extract zip ini, buka folder `dearly` di VS Code / terminal
3. Install dependency (satu perintah, tunggu selesai):
   ```
   npm install
   ```
4. Buat project gratis di https://supabase.com (New Project, catat password database-nya)
5. Di Supabase Dashboard buka **SQL Editor**, copy isi file `supabase/migrations/0001_init.sql`, klik **Run**
6. Di Supabase Dashboard buka **Project Settings → API**, catat: Project URL, anon key, service_role key
7. Copy `.env.example` menjadi `.env.local`, isi ketiga nilai di atas
8. Jalankan:
   ```
   npm run dev
   ```
9. Buka http://localhost:3000

## Deploy ke Vercel (gratis)

1. Upload folder ini ke repository GitHub kamu (jangan commit `.env.local`)
2. Login https://vercel.com → **Add New → Project** → import repo tersebut
3. Di **Environment Variables** isi:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (URL Vercel kamu, mis. https://dearly.vercel.app)
4. Klik **Deploy**, tunggu selesai
5. Nama project menentukan subdomain `*.vercel.app` (selama tersedia)

Catatan: Vercel Hobby untuk penggunaan personal/non-komersial.

## Keamanan
- Row Level Security aktif di semua tabel; tidak ada policy publik, jadi akses langsung anon ke tabel ditolak
- Semua data diakses lewat API routes server memakai service_role key (hanya di server, tidak pernah ke browser)
- Kode akses & session token disimpan sebagai hash, bukan plaintext
- Cookie session HttpOnly, rate limiting untuk create/access/confession/letter/chat
- QRIS donasi: `public/images/donation-qris.png` adalah gambar asli dari pemilik project, tidak digambar ulang

## Struktur
```
app/            halaman + API routes
components/     Envelope, Hearts, Footer, QrisZoom
lib/            supabase client, auth (hash, session, rate limit)
supabase/       migrations SQL
public/images/  donation-qris.png
```

© 2026 Dearly. Made with love by Ahmad Arkan.
