-- Review and apply in staging first. Never expose service-role credentials.
begin;
create table public.gorae_reservations (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(trim(name)) between 1 and 80),
 phone text not null check (phone ~ '^01[016789]-?[0-9]{3,4}-?[0-9]{4}$'),
 date date not null,
 time text not null check (time in ('11:30','12:00','12:30','13:00','17:30','18:00','18:30','19:00','19:30')),
 guests text not null check (guests in ('1명','2명','3명','4명','5명 이상 (단체)')),
 note text not null default '' check (char_length(note) <= 500),
 status text not null default '접수대기' check (status in ('접수대기','예약확정','취소')),
 created_at timestamptz not null default now()
);
alter table public.gorae_reservations enable row level security;
revoke all on public.gorae_reservations from public, anon, authenticated;
grant insert (name,phone,date,time,guests,note) on public.gorae_reservations to anon, authenticated;
grant select on public.gorae_reservations to authenticated;
grant update (status) on public.gorae_reservations to authenticated;
create policy reservation_submit on public.gorae_reservations for insert to anon, authenticated
 with check (status = '접수대기' and date >= (now() at time zone 'Asia/Seoul')::date);
create policy reservation_admin_read on public.gorae_reservations for select to authenticated
 using (auth.jwt()->'app_metadata'->'gorae_reservation_admin' = 'true'::jsonb);
create policy reservation_admin_update on public.gorae_reservations for update to authenticated
 using (auth.jwt()->'app_metadata'->'gorae_reservation_admin' = 'true'::jsonb)
 with check (auth.jwt()->'app_metadata'->'gorae_reservation_admin' = 'true'::jsonb);
commit;
