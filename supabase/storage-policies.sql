-- First create a Storage bucket named "job-media" in Supabase Dashboard.
-- Set the bucket to Public so the public job feed can display uploaded images.

drop policy if exists "Public can view job media" on storage.objects;
create policy "Public can view job media"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'job-media');

drop policy if exists "Admins can upload job media" on storage.objects;
create policy "Admins can upload job media"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'job-media'
  and exists (
    select 1 from public.admin_users au
    where au.user_id = (select auth.uid())
  )
);

drop policy if exists "Admins can update job media" on storage.objects;
create policy "Admins can update job media"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'job-media'
  and exists (
    select 1 from public.admin_users au
    where au.user_id = (select auth.uid())
  )
)
with check (
  bucket_id = 'job-media'
  and exists (
    select 1 from public.admin_users au
    where au.user_id = (select auth.uid())
  )
);

drop policy if exists "Admins can delete job media" on storage.objects;
create policy "Admins can delete job media"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'job-media'
  and exists (
    select 1 from public.admin_users au
    where au.user_id = (select auth.uid())
  )
);
