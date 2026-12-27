create table public.webinar_registrations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  email text not null check (char_length(email) between 5 and 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  interest text check (interest is null or interest in ('audio','voz','video','workflow','todo','otro')),
  webinar_consent boolean not null check (webinar_consent = true),
  course_updates boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.webinar_registrations enable row level security;
revoke all on table public.webinar_registrations from public, anon, authenticated;
grant insert (name,email,interest,webinar_consent,course_updates) on public.webinar_registrations to anon, authenticated;
grant select, insert, update, delete on public.webinar_registrations to service_role;
create policy "Submit webinar registration" on public.webinar_registrations for insert to anon, authenticated with check (webinar_consent = true);
create index webinar_registrations_created_at_idx on public.webinar_registrations(created_at desc);