CREATE TABLE public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  type text NOT NULL CHECK (type IN ('contact', 'datasheet')),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(btrim(email)) BETWEEN 3 AND 254),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 40),
  company text CHECK (company IS NULL OR char_length(company) <= 150),
  location text CHECK (location IS NULL OR char_length(location) <= 150),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 3000),
  collection_slug text CHECK (collection_slug IS NULL OR char_length(collection_slug) <= 60),
  source_path text CHECK (source_path IS NULL OR char_length(source_path) <= 200),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  notes text CHECK (notes IS NULL OR char_length(notes) <= 2000),
  handled_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  handled_at timestamptz,
  ip_hash text CHECK (ip_hash IS NULL OR char_length(ip_hash) = 64),
  notified_at timestamptz,
  notify_error text CHECK (notify_error IS NULL OR char_length(notify_error) <= 200)
);

CREATE INDEX inquiries_created_at_idx ON public.inquiries (created_at DESC);
CREATE INDEX inquiries_ip_hash_created_at_idx ON public.inquiries (ip_hash, created_at DESC);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.inquiries FROM anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON TABLE public.inquiries TO authenticated;
GRANT ALL ON TABLE public.inquiries TO service_role;

CREATE POLICY "CDK admins can read inquiries" ON public.inquiries
  FOR SELECT TO authenticated USING (public.is_cdk_admin());
CREATE POLICY "CDK admins can update inquiries" ON public.inquiries
  FOR UPDATE TO authenticated USING (public.is_cdk_admin()) WITH CHECK (public.is_cdk_admin());
CREATE POLICY "CDK super admins can delete inquiries" ON public.inquiries
  FOR DELETE TO authenticated USING (public.is_cdk_super_admin());
