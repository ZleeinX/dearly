-- Dearly initial schema
-- Jalankan di Supabase Dashboard -> SQL Editor
create extension if not exists pgcrypto;

create table if not exists public.inboxes (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  display_name text,
  access_code_hash text not null,
  access_code_salt text not null,
  recovery_code_hash text not null,
  recovery_code_salt text not null,
  created_at timestamptz default now()
);

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  inbox_id uuid references public.inboxes(id) on delete cascade,
  token_hash text unique not null,
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  recipient_name text not null,
  recipient_username text,
  sender_name text,
  title text not null,
  content text not null,
  theme text default 'rose',
  song_url text,
  reveal_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.confessions (
  id uuid primary key default gen_random_uuid(),
  inbox_id uuid references public.inboxes(id) on delete cascade,
  body text not null,
  emotion text,
  is_read boolean default false,
  is_archived boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  confession_id uuid references public.confessions(id) on delete cascade,
  inbox_id uuid references public.inboxes(id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations(id) on delete cascade,
  sender text not null check (sender in ('owner','guest')),
  body text not null,
  created_at timestamptz default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  confession_id uuid references public.confessions(id) on delete set null,
  reason text,
  created_at timestamptz default now()
);

create table if not exists public.rate_events (
  id uuid primary key default gen_random_uuid(),
  bucket text not null,
  created_at timestamptz default now()
);

-- Row Level Security: aktif di semua tabel.
-- Tidak ada policy untuk anon/authenticated, artinya akses publik langsung
-- ke tabel DITOLAK. Semua akses data lewat API routes Next.js di server
-- memakai service_role key (yang bypass RLS) setelah validasi aplikasi.
alter table public.inboxes enable row level security;
alter table public.sessions enable row level security;
alter table public.letters enable row level security;
alter table public.confessions enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.reports enable row level security;
alter table public.rate_events enable row level security;

create index if not exists idx_confessions_inbox on public.confessions(inbox_id, created_at desc);
create index if not exists idx_messages_conv on public.messages(conversation_id, created_at);
create index if not exists idx_rate_bucket on public.rate_events(bucket, created_at desc);
