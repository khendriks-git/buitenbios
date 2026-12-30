-- Buitenbios 2026: Schema, RLS Policies, and Admin Allowlist
-- Run via Supabase SQL Editor or `supabase db push` once your project is created.

-- 1. Admin email allowlist (only keeshendriks@gmail.com initially)
create table if not exists public.admin_emails (
    email text primary key,
    created_at timestamptz not null default now()
);

alter table public.admin_emails enable row level security;

-- Authenticated users can only check their own row (prevents listing all admin emails)
drop policy if exists "admins_read_own_email" on public.admin_emails;
create policy "admins_read_own_email"
    on public.admin_emails
    for select
    to authenticated
    using (
        lower(email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    );

insert into public.admin_emails (email)
values ('keeshendriks@gmail.com')
on conflict (email) do nothing;

-- 2. Events (outdoor cinema venues / festivals)
create table if not exists public.events (
    id text primary key,
    title text not null,
    district text not null,
    location text not null,
    latitude double precision not null,
    longitude double precision not null,
    gmaps text not null default '',
    description text not null default '',
    image_url text not null default '',
    image_gallery jsonb not null default '[]'::jsonb,
    sort_order integer not null default 0,
    updated_at timestamptz not null default now()
);

alter table public.events enable row level security;

drop policy if exists "events_public_read" on public.events;
create policy "events_public_read"
    on public.events
    for select
    to anon, authenticated
    using (true);

drop policy if exists "events_admin_insert" on public.events;
create policy "events_admin_insert"
    on public.events
    for insert
    to authenticated
    with check (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

drop policy if exists "events_admin_update" on public.events;
create policy "events_admin_update"
    on public.events
    for update
    to authenticated
    using (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    )
    with check (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

drop policy if exists "events_admin_delete" on public.events;
create policy "events_admin_delete"
    on public.events
    for delete
    to authenticated
    using (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

-- 3. Event Editions (per-year program, pricing, dates)
create table if not exists public.event_editions (
    id uuid primary key default gen_random_uuid(),
    event_id text not null references public.events(id) on delete cascade,
    year integer not null check (year >= 2000 and year <= 2100),
    period text not null default '',
    months jsonb not null default '[]'::jsonb,
    price text not null default 'paid' check (price in ('free', 'paid')),
    ticket_price text not null default '',
    start_time text not null default '21:00',
    spoken_lang text not null default '',
    subtitles text not null default '',
    description text,
    website text,
    ticket_link text,
    image_url text,
    extras jsonb not null default '[]'::jsonb,
    program jsonb not null default '[]'::jsonb,
    updated_at timestamptz not null default now(),
    unique (event_id, year)
);

create index if not exists idx_event_editions_event_id on public.event_editions(event_id);
create index if not exists idx_event_editions_year on public.event_editions(year);

alter table public.event_editions enable row level security;

drop policy if exists "editions_public_read" on public.event_editions;
create policy "editions_public_read"
    on public.event_editions
    for select
    to anon, authenticated
    using (true);

drop policy if exists "editions_admin_insert" on public.event_editions;
create policy "editions_admin_insert"
    on public.event_editions
    for insert
    to authenticated
    with check (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

drop policy if exists "editions_admin_update" on public.event_editions;
create policy "editions_admin_update"
    on public.event_editions
    for update
    to authenticated
    using (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    )
    with check (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

drop policy if exists "editions_admin_delete" on public.event_editions;
create policy "editions_admin_delete"
    on public.event_editions
    for delete
    to authenticated
    using (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

-- 4. Affiliate Streaming Partners
create table if not exists public.affiliate_services (
    id text primary key,
    name text not null,
    description text not null default '',
    logo_url text not null default '',
    affiliate_url text not null,
    cta_text text not null default 'Bekijk Aanbod',
    badge_text text,
    sort_order integer not null default 0,
    updated_at timestamptz not null default now()
);

alter table public.affiliate_services enable row level security;

drop policy if exists "affiliates_public_read" on public.affiliate_services;
create policy "affiliates_public_read"
    on public.affiliate_services
    for select
    to anon, authenticated
    using (true);

drop policy if exists "affiliates_admin_insert" on public.affiliate_services;
create policy "affiliates_admin_insert"
    on public.affiliate_services
    for insert
    to authenticated
    with check (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

drop policy if exists "affiliates_admin_update" on public.affiliate_services;
create policy "affiliates_admin_update"
    on public.affiliate_services
    for update
    to authenticated
    using (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    )
    with check (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

drop policy if exists "affiliates_admin_delete" on public.affiliate_services;
create policy "affiliates_admin_delete"
    on public.affiliate_services
    for delete
    to authenticated
    using (
        coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
        and exists (
            select 1 from public.admin_emails a
            where lower(a.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        )
    );

-- Explicit Data API grants (RLS still enforces row-level access)
grant select on public.events, public.event_editions, public.affiliate_services to anon, authenticated;
grant select on public.admin_emails to authenticated;
grant insert, update, delete on public.events, public.event_editions, public.affiliate_services to authenticated;
