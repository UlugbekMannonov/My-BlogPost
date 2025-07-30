-- 1. Create the profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  first_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc', now()) not null,
  updated_at timestamp with time zone default timezone('utc', now()) not null
);

-- 2. Trigger function to insert into profiles on new user
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, created_at, updated_at)
  values (new.id, new.email, timezone('utc', now()), timezone('utc', now()));
  return new;
end;
$$ language plpgsql security definer;

-- 3. Trigger on auth.users
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 4. Enable Row Level Security
alter table public.profiles enable row level security;

-- 5. RLS Policy: Only allow users to manage their own profile
create policy "Users can manage own profile" on public.profiles
  for all
  using (auth.uid() = id); 