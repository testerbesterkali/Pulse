-- Core Schema for BrandGenius AI

-- Enable pgvector for future AI search features
CREATE EXTENSION IF NOT EXISTS vector;

-- Teams (Multi-tenancy foundation)
CREATE TABLE IF NOT EXISTS teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  plan text DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'agency', 'enterprise')),
  seats integer DEFAULT 1,
  usage_limits jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Profiles (User data linked to teams)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  team_id uuid REFERENCES teams ON DELETE SET NULL,
  role text DEFAULT 'viewer' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Brands
CREATE TABLE IF NOT EXISTS brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid NOT NULL REFERENCES teams ON DELETE CASCADE,
  name text NOT NULL,
  website_url text,
  status text DEFAULT 'extracting' CHECK (status IN ('extracting', 'active', 'paused')),
  dna_profile jsonb DEFAULT '{}',
  assets_bucket_path text,
  extracted_at timestamptz,
  last_refreshed timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Brand Assets
CREATE TABLE IF NOT EXISTS brand_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('logo', 'color', 'font', 'image', 'video')),
  url text NOT NULL,
  metadata jsonb DEFAULT '{}',
  extracted boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Competitors
CREATE TABLE IF NOT EXISTS competitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands ON DELETE CASCADE,
  name text NOT NULL,
  website_url text,
  social_handles jsonb DEFAULT '{}',
  dna_profile jsonb DEFAULT '{}',
  monitoring_status text DEFAULT 'active' CHECK (monitoring_status IN ('active', 'paused')),
  last_analyzed timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Content Campaigns
CREATE TABLE IF NOT EXISTS content_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands ON DELETE CASCADE,
  name text NOT NULL,
  goal text,
  theme text,
  start_date date,
  end_date date,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'completed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Generated Content
CREATE TABLE IF NOT EXISTS generated_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES content_campaigns ON DELETE SET NULL,
  brand_id uuid NOT NULL REFERENCES brands ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('image', 'video', 'carousel', 'text')),
  platform text NOT NULL,
  content_data jsonb NOT NULL DEFAULT '{}',
  brand_dna_snapshot jsonb DEFAULT '{}',
  engagement_prediction integer CHECK (engagement_prediction BETWEEN 0 AND 100),
  ai_reasoning text,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'scheduled', 'published', 'archived')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Publishing Queue
CREATE TABLE IF NOT EXISTS publishing_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id uuid NOT NULL REFERENCES generated_content ON DELETE CASCADE,
  platform text NOT NULL,
  scheduled_at timestamptz NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'publishing', 'published', 'failed')),
  platform_post_id text,
  published_url text,
  error_log text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- RLS POLICIES (Initial strict team isolation)

ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE competitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE publishing_queue ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can only see their own profile
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Team isolation for all other data
CREATE POLICY "Team members can view team data" ON teams FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.team_id = teams.id)
);

CREATE POLICY "Team members can view brands" ON brands FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.team_id = brands.team_id)
);

CREATE POLICY "Team members can view content" ON generated_content FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.team_id = generated_content.brand_id)
);

-- Note: Simplified RLS for brevity, will become more granular in production.
