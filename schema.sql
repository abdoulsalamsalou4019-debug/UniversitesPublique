create table universities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  acronym text,
  city text,
  description text,
  official_website text,
  logo_url text,
  banner_url text,
  status text default 'published',
  created_at timestamptz default now()
);

create table faculties (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id) on delete cascade,
  name text not null,
  kind text,
  description text,
  image_url text,
  position integer default 0
);

create table fields (
  id uuid primary key default gen_random_uuid(),
  name text unique not null
);

create table programs (
  id uuid primary key default gen_random_uuid(),
  university_id uuid references universities(id) on delete cascade,
  faculty_id uuid references faculties(id) on delete set null,
  field_id uuid references fields(id) on delete set null,
  name text not null,
  slug text not null,
  degree text,
  duration text,
  language text default 'Français',
  description text,
  admission_requirements text,
  career_paths text,
  image_url text,
  status text default 'published',
  source_url text,
  updated_at timestamptz default now()
);

create table program_images (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references programs(id) on delete cascade,
  image_url text not null,
  caption text,
  position integer default 0
);

create table admin_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  role text default 'admin',
  created_at timestamptz default now()
);
