-- À exécuter après schema.sql
create table if not exists public.tracks(id uuid primary key default gen_random_uuid(),title text not null,artist text not null,album text,genre text,cover text,url text not null,bio text,created_at timestamptz default now());
create table if not exists public.user_data(user_id uuid primary key references auth.users on delete cascade,data jsonb not null);
alter table public.tracks enable row level security;
alter table public.user_data enable row level security;
drop policy if exists lire on public.tracks;
create policy lire on public.tracks for select using(true);
drop policy if exists gerer on public.tracks;
create policy gerer on public.tracks for all to authenticated using(public.is_admin()) with check(public.is_admin());
drop policy if exists moi on public.user_data;
create policy moi on public.user_data for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
grant select on public.tracks to anon,authenticated;
grant insert,update,delete on public.tracks to authenticated;
grant select,insert,update on public.user_data to authenticated;
