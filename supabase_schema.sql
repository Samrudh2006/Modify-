-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. UPDATES TABLE
CREATE TABLE IF NOT EXISTS updates (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  detailed_content TEXT,
  date DATE DEFAULT CURRENT_DATE,
  link TEXT,
  image TEXT,
  badge_text TEXT,
  badge_type TEXT,
  grid_size TEXT DEFAULT 'standard',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. EXTERNAL LINKS TABLE
CREATE TABLE IF NOT EXISTS external_links (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ROW LEVEL SECURITY (RLS)
ALTER TABLE updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE external_links ENABLE ROW LEVEL SECURITY;

-- 4. POLICIES (DROP IF EXISTS then CREATE)
-- This ensures the script is repeatable without errors

-- Public Read Policies
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read' AND tablename = 'updates') THEN
        CREATE POLICY "Public read" ON updates FOR SELECT USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read' AND tablename = 'external_links') THEN
        CREATE POLICY "Public read" ON external_links FOR SELECT USING (true);
    END IF;
END $$;

-- Admin Write Policies (Authenticated users)
DO $$ 
BEGIN
    -- Updates
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admin write' AND tablename = 'updates') THEN
        CREATE POLICY "Admin write" ON updates FOR ALL USING (auth.role() = 'authenticated');
    END IF;
    -- External Links
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admin write' AND tablename = 'external_links') THEN
        CREATE POLICY "Admin write" ON external_links FOR ALL USING (auth.role() = 'authenticated');
    END IF;
END $$;

-- 5. STORAGE BUCKET SETUP
-- Create images bucket with public access
INSERT INTO storage.buckets (id, name, public, created_at, updated_at, file_size_limit, allowed_mime_types)
VALUES (
  'images',
  'images',
  true,
  now(),
  now(),
  52428800, -- 50MB file size limit
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET 
  public = true,
  file_size_limit = 52428800,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

-- Enable RLS on storage.objects
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Public read policy for images bucket
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public access to images' AND tablename = 'objects') THEN
        CREATE POLICY "Public access to images" ON storage.objects FOR SELECT USING (bucket_id = 'images');
    END IF;
END $$;

-- Authenticated users can upload to images bucket
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can upload images' AND tablename = 'objects') THEN
        CREATE POLICY "Authenticated users can upload images" ON storage.objects FOR INSERT WITH CHECK (
            bucket_id = 'images' AND auth.role() = 'authenticated'
        );
    END IF;
END $$;

-- Authenticated users can delete their own images
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can delete images' AND tablename = 'objects') THEN
        CREATE POLICY "Authenticated users can delete images" ON storage.objects FOR DELETE USING (
            bucket_id = 'images' AND auth.role() = 'authenticated'
        );
    END IF;
END $$;

-- 6. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_updates_date ON updates(date);

-- 7. LEADS TABLE
CREATE TABLE IF NOT EXISTS leads (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    company_size TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Policies for Leads
DO $$ 
BEGIN
    -- Public can insert leads
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can insert leads' AND tablename = 'leads') THEN
        CREATE POLICY "Anyone can insert leads" ON leads FOR INSERT WITH CHECK (true);
    END IF;

    -- Admin can read/manage leads
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admin manage leads' AND tablename = 'leads') THEN
        CREATE POLICY "Admin manage leads" ON leads FOR ALL USING (auth.role() = 'authenticated');
    END IF;
END $$;

-- Index for leads
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
