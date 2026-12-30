-- SQL rollout for the Academy webinar attribution feature.
-- Review and apply in Academy's Supabase project BEFORE deploying the frontend branch.
-- All fields are nullable; existing rows, insert policy, consent and emails stay unchanged.
begin;
alter table public.webinar_registrations
  add column if not exists utm_source text check (utm_source is null or utm_source ~ '^[a-z0-9][a-z0-9._-]{0,79}$'),
  add column if not exists utm_medium text check (utm_medium is null or utm_medium ~ '^[a-z0-9][a-z0-9._-]{0,79}$'),
  add column if not exists utm_campaign text check (utm_campaign is null or utm_campaign ~ '^[a-z0-9][a-z0-9._-]{0,79}$'),
  add column if not exists utm_content text check (utm_content is null or utm_content ~ '^[a-z0-9][a-z0-9._-]{0,79}$');
-- Existing registration roles have column-level INSERT, not table-level access.
-- Extend INSERT to these four optional labels only; never grant SELECT.
grant insert (utm_source, utm_medium, utm_campaign, utm_content)
  on public.webinar_registrations to anon, authenticated;
notify pgrst, 'reload schema';
commit;

-- Verify these four columns, existing insert privileges, and RLS before deploying.
-- Read-only reporting after rollout (exclude identified test addresses separately):
-- SELECT coalesce(utm_source, 'sin atribuir') AS origen,
--        count(*) AS registros,
--        count(*) filter (where course_updates) AS interesados_en_curso
-- FROM public.webinar_registrations
-- GROUP BY 1 ORDER BY 2 DESC;
