-- 001_create_users.sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Minimal users table (adjust columns if your app expects extra fields)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email text UNIQUE NOT NULL,
  name text,
  password_hash text,    -- nullable: use for email/password auth if you need it
  credits integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
