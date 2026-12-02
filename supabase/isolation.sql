-- RANKED: data isolation. Paste into Supabase Dashboard > SQL Editor > New query > Run.
-- Safe to run more than once.

-- 1. In the reviews table, each user can only read THEIR OWN rows.
drop policy if exists "Logged-in users can read reviews" on public.reviews;
drop policy if exists "Users can read their own reviews" on public.reviews;
create policy "Users can read their own reviews"
  on public.reviews for select
  to authenticated
  using (auth.uid() = user_id);

-- 2. Other students' reviews are shared ANONYMOUSLY (no user_id) and only with
--    logged-in users, through this read-only function.
create or replace function public.shared_reviews()
returns table (
  id uuid, professor text, course text, rating smallint,
  semester text, body text, created_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select r.id, r.professor, r.course, r.rating, r.semester, r.body, r.created_at
  from public.reviews r
  where auth.uid() is not null
  order by r.created_at desc;
$$;

revoke all on function public.shared_reviews() from public, anon;
grant execute on function public.shared_reviews() to authenticated;
