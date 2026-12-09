/*
# Create leads table for the Dhisai contact form

1. New Tables
- `leads`: one row per contact-form submission from the website.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - visitor's name
  - `email` (text, not null) - visitor's email address
  - `company` (text, nullable) - optional company name
  - `project_type` (text, not null, default 'web') - one of: web / mobile / ai / other
  - `message` (text, not null) - what the visitor wants to build
  - `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `leads`.
- Grant INSERT to `anon` + `authenticated` only (visitors submit the form without signing in).
- No SELECT/UPDATE/DELETE policies for client roles: submissions are write-only from the
  browser, so nobody can read or tamper with other visitors' leads through the public site.
- Grant SELECT to `service_role` so the studio can read leads server-side if needed later.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  project_type text NOT NULL DEFAULT 'web',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, company, project_type, message) ON leads TO anon, authenticated;
GRANT SELECT ON leads TO service_role;

DROP POLICY IF EXISTS "anon_can_insert_leads" ON leads;
CREATE POLICY "anon_can_insert_leads"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);
