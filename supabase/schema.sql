-- Jalankan sekali di SQL Editor Supabase. Ganti OWNER UUID pada langkah README.
-- RLS adalah batas keamanan sebenarnya, bukan sekadar menyembunyikan menu.
create table if not exists public.site_owners (user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.site_content (id text primary key check(id = 'main'), content jsonb not null check(jsonb_typeof(content) = 'object'));
create table if not exists public.private_entries (id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade, title text not null, body text not null, created_at timestamptz not null default now());
alter table public.site_owners enable row level security;
alter table public.site_content enable row level security;
alter table public.private_entries enable row level security;
revoke all on public.site_owners, public.site_content, public.private_entries from anon, authenticated;
grant select on public.site_owners to authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
grant select, insert, update, delete on public.private_entries to authenticated;
create policy "owner sees own membership" on public.site_owners for select to authenticated using (user_id = (select auth.uid()));
create policy "anyone reads public content" on public.site_content for select to anon, authenticated using (true);
create policy "owner inserts content" on public.site_content for insert to authenticated with check (exists (select 1 from public.site_owners where user_id = (select auth.uid())));
create policy "owner updates content" on public.site_content for update to authenticated using (exists (select 1 from public.site_owners where user_id = (select auth.uid()))) with check (exists (select 1 from public.site_owners where user_id = (select auth.uid())));
create policy "owner manages own private notes" on public.private_entries for all to authenticated using (owner_id = (select auth.uid()) and exists (select 1 from public.site_owners where user_id = (select auth.uid()))) with check (owner_id = (select auth.uid()) and exists (select 1 from public.site_owners where user_id = (select auth.uid())));
-- Bucket PUBLIC khusus media yang memang boleh dilihat siapa saja.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values ('swan-media','swan-media',true,10485760,array['image/jpeg','image/png','image/webp','image/gif','audio/mpeg','audio/wav','audio/x-wav','audio/ogg','audio/mp4']) on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
create policy "owner uploads public media" on storage.objects for insert to authenticated with check (bucket_id='swan-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists (select 1 from public.site_owners where user_id=(select auth.uid())));
create policy "owner reads own media metadata" on storage.objects for select to authenticated using (bucket_id='swan-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists (select 1 from public.site_owners where user_id=(select auth.uid())));
create policy "owner deletes own media" on storage.objects for delete to authenticated using (bucket_id='swan-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists (select 1 from public.site_owners where user_id=(select auth.uid())));
