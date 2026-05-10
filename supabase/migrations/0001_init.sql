-- Temtra — initial schema for contact messages and quote requests
-- Run via Supabase SQL editor or `supabase db push`.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  message text not null,
  status text not null default 'new'
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  cargo_type text not null,
  weight_kg numeric,
  volume_m3 numeric,
  packaging text not null check (packaging in ('pallets','bulk','boxes','other')),
  origin text not null,
  destination text not null,
  pickup_date date,
  vehicle_type text not null check (vehicle_type in ('any','light','medium','heavy','flatbed')),
  contact_name text not null,
  company text,
  email text not null,
  phone text not null,
  notes text,
  status text not null default 'new'
);

-- Both tables are written by the Next.js server using the service role key.
-- Enable RLS to deny any anon/auth client-side access by default.
alter table public.contact_messages enable row level security;
alter table public.quote_requests enable row level security;

-- No policies are created intentionally: RLS is fully restrictive for anon/auth.
-- The server-side service role bypasses RLS and is the only writer/reader.

create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);
create index if not exists quote_requests_created_idx on public.quote_requests (created_at desc);
