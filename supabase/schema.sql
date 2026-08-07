-- Supabase Dashboard > SQL Editor 에 붙여넣고 Run 하세요.

create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 20),
  message text not null check (char_length(message) between 1 and 200),
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

-- 누구나 읽을 수 있음
drop policy if exists "guestbook read" on public.guestbook;
create policy "guestbook read"
  on public.guestbook for select
  to anon, authenticated
  using (true);

-- 누구나 쓸 수 있음 (샘플이므로 익명 허용, 수정/삭제는 불가)
drop policy if exists "guestbook insert" on public.guestbook;
create policy "guestbook insert"
  on public.guestbook for insert
  to anon, authenticated
  with check (true);

create index if not exists guestbook_created_at_idx
  on public.guestbook (created_at desc);
