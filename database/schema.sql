-- Enable the pgvector extension to work with embedding vectors
create extension if not exists vector;

-- 1. PROFILES (Producers)
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  username text unique,
  full_name text,
  avatar_url text,
  stripe_account_id text, -- For Stripe Connect
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. BEATS (The Product)
create table beats (
  id uuid default gen_random_uuid() primary key,
  producer_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text,
  price decimal(10, 2) not null, -- Price in USD
  cover_image_url text,
  audio_file_url text not null, -- The raw file (or tagged version)
  preview_file_url text, -- Short snippet for playback
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. AUDIO FEATURES (The "Sonic Fingerprint")
create table audio_features (
  id uuid default gen_random_uuid() primary key,
  beat_id uuid references beats(id) on delete cascade not null unique,
  bpm float,
  key_signature text,
  danceability float,
  -- The embedding vector. 
  -- IMPORTANT: Dimensions must match the Python model. 
  -- We used MFCC(26) + Spectral Contrast(14) = 40 dimensions in main.py.
  embedding vector(40) 
);

-- 4. MATCHING FUNCTION (Cosine Similarity)
create or replace function match_beats (
  query_embedding vector(40),
  match_threshold float,
  match_count int
)
returns table (
  beat_id uuid,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    audio_features.beat_id,
    1 - (audio_features.embedding <=> query_embedding) as similarity
  from audio_features
  where 1 - (audio_features.embedding <=> query_embedding) > match_threshold
  order by audio_features.embedding <=> query_embedding
  limit match_count;
end;
$$;

-- RLS Policies (Security)
alter table profiles enable row level security;
alter table beats enable row level security;
alter table audio_features enable row level security;

-- Public read access
create policy "Public profiles are viewable by everyone." on profiles for select using (true);
create policy "Public beats are viewable by everyone." on beats for select using (true);
create policy "Public audio features are viewable by everyone." on audio_features for select using (true);

-- Insert access (Authenticated users only)
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);
create policy "Producers can upload beats." on beats for insert with check (auth.uid() = producer_id);
-- Audio features usually inserted by the backend system or the producer
create policy "Producers can add audio features." on audio_features for insert with check (
  exists (select 1 from beats where id = beat_id and producer_id = auth.uid())
);
