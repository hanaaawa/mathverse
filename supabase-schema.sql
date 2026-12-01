-- ============================================================================
-- MATHVERSE DATABASE SCHEMA FOR SUPABASE (PostgreSQL)
-- Cara pakai:
-- 1. Buka Dashboard Supabase -> menu "SQL Editor" -> klik "New Query"
-- 2. Copy-Paste seluruh isi file ini ke editor
-- 3. Klik tombol "Run" (atau Ctrl + Enter)
-- ============================================================================

-- 1. Tabel Profil Siswa (terhubung otomatis dengan akun Auth Email & Google)
create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    email text,
    name text not null default 'Petualang Mathverse',
    username text,
    grade text not null default 'Kelas 5 SD',
    world text not null default 'Dunia 2 · Zona Petualang',
    plan text not null default 'free' check (plan in ('free', 'premium')),
    premium_until timestamptz,
    xp integer not null default 100,
    coins integer not null default 50,
    streak integer not null default 1,
    avatar text not null default '🦉',
    owned_avatars text[] not null default array['🦉', '🦊'],
    onboarded boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- 2. Tabel Riwayat Transaksi Pembayaran Xendit (QRIS, E-Wallet, Transfer Bank)
create table if not exists public.transactions (
    id uuid primary key default gen_random_uuid(),
    external_id text unique not null,
    xendit_invoice_id text,
    user_id uuid references auth.users(id) on delete set null,
    email text,
    student_name text,
    amount integer not null default 50000,
    status text not null default 'PENDING',
    payment_method text,
    payment_channel text,
    invoice_url text,
    paid_at timestamptz,
    created_at timestamptz not null default now()
);

-- 3. Aktifkan Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.transactions enable row level security;

-- Policy: User hanya boleh melihat & mengedit profil miliknya sendiri
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
    on public.profiles for select
    using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
    on public.profiles for insert
    with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
    on public.profiles for update
    using (auth.uid() = id)
    with check (auth.uid() = id);

-- Policy: User hanya boleh melihat transaksi miliknya sendiri
drop policy if exists "Users can view own transactions" on public.transactions;
create policy "Users can view own transactions"
    on public.transactions for select
    using (auth.uid() = user_id);

-- 4. Keamanan Tambahan: Cegah user biasa mengubah status 'plan' menjadi 'premium' sendiri dari browser
-- (Hanya server backend / Xendit webhook dengan service_role yang boleh mengubah kolom plan)
create or replace function public.protect_profile_plan()
returns trigger
language plpgsql
security definer
as $$
begin
    if current_setting('request.jwt.claim.role', true) = 'authenticated' then
        new.plan := old.plan;
        new.premium_until := old.premium_until;
    end if;
    new.updated_at := now();
    return new;
end;
$$;

drop trigger if exists trg_protect_profile_plan on public.profiles;
create trigger trg_protect_profile_plan
    before update on public.profiles
    for each row execute function public.protect_profile_plan();

-- 5. Trigger Otomatis: Buat baris profil baru tiap kali user daftar via Email atau Google OAuth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
    raw_name text;
    clean_username text;
begin
    raw_name := coalesce(
        new.raw_user_meta_data ->> 'full_name',
        new.raw_user_meta_data ->> 'name',
        split_part(coalesce(new.email, 'siswa'), '@', 1)
    );
    clean_username := lower(regexp_replace(raw_name, '[^a-zA-Z0-9]+', '_', 'g'));

    insert into public.profiles (id, email, name, username, plan, xp, coins, streak, avatar, owned_avatars, onboarded)
    values (
        new.id,
        new.email,
        raw_name,
        clean_username,
        'free',
        100,
        50,
        1,
        '🦉',
        array['🦉', '🦊'],
        false
    )
    on conflict (id) do nothing;

    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();
