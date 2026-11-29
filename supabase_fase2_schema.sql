-- =========================================================================
-- ELITECOACH PRO — FASE 2 (BANCO POSTGRESQL + LOGIN INDIVIDUAL POR ALUNO)
-- =========================================================================
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  full_name text not null,
  email text unique,
  role text not null default 'aluno' check (role in ('coach', 'aluno')),
  sex text default 'M',
  age integer default 27,
  height_cm numeric(5,1) default 178,
  weight_kg numeric(5,1) default 85,
  bf_pct numeric(4,1) default 13.4,
  activity_factor numeric(4,3) default 1.55,
  goal text default 'Bulking',
  water_ml integer default 0,
  created_at timestamptz not null default now()
);
