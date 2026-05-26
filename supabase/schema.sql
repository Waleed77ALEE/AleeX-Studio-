-- Create profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  created_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Create processing jobs table
create table if not exists public.processing_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tool_type text not null,
  file_name text not null,
  file_url text,
  status text default 'pending',
  progress integer default 0,
  result_url text,
  stems jsonb,
  parameters jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table public.processing_jobs enable row level security;

create policy "jobs_select_own" on public.processing_jobs for select using (auth.uid() = user_id);
create policy "jobs_insert_own" on public.processing_jobs for insert with check (auth.uid() = user_id);
create policy "jobs_update_own" on public.processing_jobs for update using (auth.uid() = user_id);
create policy "jobs_delete_own" on public.processing_jobs for delete using (auth.uid() = user_id);

-- Create voice clones table
create table if not exists public.voice_clones (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  voice_name text not null,
  sample_url text not null,
  clone_urls text[] default array[]::text[],
  settings jsonb,
  created_at timestamp with time zone default now()
);

alter table public.voice_clones enable row level security;

create policy "clones_select_own" on public.voice_clones for select using (auth.uid() = user_id);
create policy "clones_insert_own" on public.voice_clones for insert with check (auth.uid() = user_id);
create policy "clones_update_own" on public.voice_clones for update using (auth.uid() = user_id);
create policy "clones_delete_own" on public.voice_clones for delete using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, first_name, last_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'first_name', null),
    coalesce(new.raw_user_meta_data ->> 'last_name', null)
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
