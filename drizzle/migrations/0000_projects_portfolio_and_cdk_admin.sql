CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own role" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.is_cdk_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'::public.app_role
  );
$$;
REVOKE ALL ON FUNCTION public.is_cdk_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_cdk_admin() TO authenticated;

CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  sector TEXT NOT NULL,
  location TEXT NOT NULL,
  summary TEXT NOT NULL,
  specification TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  image_alt TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published projects" ON public.projects
  FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "CDK admins can read every project" ON public.projects
  FOR SELECT TO authenticated USING (public.is_cdk_admin());
CREATE POLICY "CDK admins can create projects" ON public.projects
  FOR INSERT TO authenticated WITH CHECK (public.is_cdk_admin());
CREATE POLICY "CDK admins can update projects" ON public.projects
  FOR UPDATE TO authenticated USING (public.is_cdk_admin()) WITH CHECK (public.is_cdk_admin());
CREATE POLICY "CDK admins can delete projects" ON public.projects
  FOR DELETE TO authenticated USING (public.is_cdk_admin());

CREATE OR REPLACE FUNCTION public.sync_cdk_admin_role()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF lower(coalesce(NEW.email, '')) = 'timothy.ogundele@cdkindustries.com' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin'::public.app_role)
    ON CONFLICT (user_id, role) DO NOTHING;
  ELSIF TG_OP = 'UPDATE' AND lower(coalesce(OLD.email, '')) = 'timothy.ogundele@cdkindustries.com' THEN
    DELETE FROM public.user_roles
    WHERE user_id = NEW.id AND role = 'admin'::public.app_role;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER sync_cdk_admin_role_on_auth_user
  AFTER INSERT OR UPDATE OF email ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.sync_cdk_admin_role();