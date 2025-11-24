-- 002_features.sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Add credits to users if not present
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS credits integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

-- Purchases (top-ups)
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  amount_cents integer NOT NULL,
  credits_added integer NOT NULL,
  provider text,
  provider_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Subscriptions
CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  plan text NOT NULL,
  price_cents integer NOT NULL,
  credits_granted integer NOT NULL,
  status text NOT NULL DEFAULT 'active',
  started_at timestamptz NOT NULL DEFAULT now(),
  ended_at timestamptz
);

-- Searches (audit)
CREATE TABLE IF NOT EXISTS searches (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  query_text text NOT NULL,
  page_size integer NOT NULL DEFAULT 100,
  leads_count integer NOT NULL,
  credits_consumed integer NOT NULL DEFAULT 1,
  engine_source text,
  metadata jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Exports (record downloaded Excel/CSV)
CREATE TABLE IF NOT EXISTS exports (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  search_id uuid REFERENCES searches(id),
  format text NOT NULL, -- 'xlsx'|'csv'
  file_name text NOT NULL,
  file_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Push jobs (push leads to AI bot)
CREATE TABLE IF NOT EXISTS push_jobs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  name text,
  script text,
  lead_count integer NOT NULL,
  status text NOT NULL DEFAULT 'queued', -- queued|processing|done|failed
  metadata jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz,
  finished_at timestamptz
);

-- push_job_leads join table
CREATE TABLE IF NOT EXISTS push_job_leads (
  push_job_id uuid NOT NULL REFERENCES push_jobs(id) ON DELETE CASCADE,
  lead_id uuid NOT NULL,
  PRIMARY KEY (push_job_id, lead_id)
);

-- CRM contact requests
CREATE TABLE IF NOT EXISTS crm_contact_requests (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  company text,
  crm_type text,
  notes text,
  file_name text,
  file_url text,
  status text DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Invoices skeleton
CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES users(id),
  period_start date NOT NULL,
  period_end date NOT NULL,
  searches_count integer NOT NULL DEFAULT 0,
  credits_used integer NOT NULL DEFAULT 0,
  total_cents integer NOT NULL DEFAULT 0,
  items jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  sent boolean DEFAULT false,
  sent_at timestamptz
);
