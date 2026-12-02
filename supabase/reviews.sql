create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  rating smallint not null check (rating between 1 and 5),
  review text not null check (char_length(btrim(review)) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

revoke all on table public.reviews from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select, insert on table public.reviews to anon, authenticated;

drop policy if exists "Anyone can read reviews" on public.reviews;
create policy "Anyone can read reviews"
  on public.reviews for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can submit reviews" on public.reviews;
create policy "Anyone can submit reviews"
  on public.reviews for insert
  to anon, authenticated
  with check (
    char_length(btrim(name)) between 1 and 60
    and rating between 1 and 5
    and char_length(btrim(review)) between 1 and 1000
  );
