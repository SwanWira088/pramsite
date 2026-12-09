-- KUOTA AI: tabel terpisah, tidak mengubah profil/jurnal/storage SWAN.
create table if not exists public.swan_ai_usage (
  bucket text primary key,
  used integer not null default 0,
  expires_at timestamptz not null
);
alter table public.swan_ai_usage enable row level security;
revoke all on public.swan_ai_usage from public, anon, authenticated;
create or replace function public.swan_ai_quota(p_visitor text,p_daily integer,p_minute integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  day_key text := 'day:' || to_char(now() at time zone 'UTC','YYYY-MM-DD');
  minute_key text := 'minute:' || p_visitor || ':' || floor(extract(epoch from now())/60)::text;
  daily_used integer;
  minute_used integer;
begin
  if p_visitor is null or p_visitor !~ '^[a-f0-9]{64}$' or p_daily is null or p_minute is null or p_daily not between 1 and 1000 or p_minute not between 1 and 20 then return false; end if;
  -- Kunci global transaksi: dua request bersamaan tidak dapat melewati kuota.
  perform pg_catalog.pg_advisory_xact_lock(76124781);
  delete from public.swan_ai_usage where expires_at < now();
  select used into daily_used from public.swan_ai_usage where bucket=day_key;
  select used into minute_used from public.swan_ai_usage where bucket=minute_key;
  if coalesce(daily_used,0)>=p_daily or coalesce(minute_used,0)>=p_minute then return false; end if;
  insert into public.swan_ai_usage as quota(bucket,used,expires_at) values(day_key,1,(date_trunc('day',now() at time zone 'UTC')+interval '1 day') at time zone 'UTC'),(minute_key,1,now()+interval '2 minutes')
  on conflict(bucket) do update set used=quota.used+1;
  return true;
end; $$;
revoke all on function public.swan_ai_quota(text,integer,integer) from public, anon, authenticated;
grant execute on function public.swan_ai_quota(text,integer,integer) to service_role;
