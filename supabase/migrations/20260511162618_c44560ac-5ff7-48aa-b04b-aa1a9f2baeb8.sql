
-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  email text,
  selected_vehicle_id text,
  google_maps_key text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "Profiles are viewable by owner" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Custom user vehicles
create table public.user_vehicles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  battery_kwh numeric not null,
  range_km numeric not null,
  efficiency_wh_per_km numeric not null,
  charging_speed_kw numeric not null,
  image_url text,
  created_at timestamptz not null default now()
);
alter table public.user_vehicles enable row level security;
create policy "Owner read vehicles" on public.user_vehicles for select using (auth.uid() = user_id);
create policy "Owner insert vehicles" on public.user_vehicles for insert with check (auth.uid() = user_id);
create policy "Owner update vehicles" on public.user_vehicles for update using (auth.uid() = user_id);
create policy "Owner delete vehicles" on public.user_vehicles for delete using (auth.uid() = user_id);

-- Trips
create table public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  origin text,
  destination text,
  stops jsonb,
  distance_km numeric,
  duration_min numeric,
  energy_kwh numeric,
  cost_savings numeric,
  co2_saved_kg numeric,
  created_at timestamptz not null default now()
);
alter table public.trips enable row level security;
create policy "Owner read trips" on public.trips for select using (auth.uid() = user_id);
create policy "Owner insert trips" on public.trips for insert with check (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)));
  return new;
end; $$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
