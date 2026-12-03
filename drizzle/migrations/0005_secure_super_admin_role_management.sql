CREATE OR REPLACE FUNCTION public.is_cdk_super_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'super_admin'::public.app_role
  );
$$;
REVOKE ALL ON FUNCTION public.is_cdk_super_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_cdk_super_admin() TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_cdk_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role IN ('admin'::public.app_role, 'super_admin'::public.app_role)
  );
$$;
REVOKE ALL ON FUNCTION public.is_cdk_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_cdk_admin() TO authenticated, service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

DROP POLICY IF EXISTS "Super admins can read all roles" ON public.user_roles;
CREATE POLICY "Super admins can read all roles" ON public.user_roles
  FOR SELECT TO authenticated USING (public.is_cdk_super_admin());
DROP POLICY IF EXISTS "Super admins can add roles" ON public.user_roles;
CREATE POLICY "Super admins can add roles" ON public.user_roles
  FOR INSERT TO authenticated WITH CHECK (public.is_cdk_super_admin());
DROP POLICY IF EXISTS "Super admins can update roles" ON public.user_roles;
CREATE POLICY "Super admins can update roles" ON public.user_roles
  FOR UPDATE TO authenticated USING (public.is_cdk_super_admin()) WITH CHECK (public.is_cdk_super_admin());
DROP POLICY IF EXISTS "Super admins can remove roles" ON public.user_roles;
CREATE POLICY "Super admins can remove roles" ON public.user_roles
  FOR DELETE TO authenticated USING (public.is_cdk_super_admin());

CREATE OR REPLACE FUNCTION public.set_cdk_user_role(_target_user_id uuid, _role public.app_role)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  target_email text;
  super_admin_count bigint;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_cdk_super_admin() THEN
    RAISE EXCEPTION 'Only CDK Super Admins can manage user roles';
  END IF;

  IF _role NOT IN ('admin'::public.app_role, 'super_admin'::public.app_role) THEN
    RAISE EXCEPTION 'Unsupported CDK role';
  END IF;

  SELECT lower(coalesce(email, '')) INTO target_email
  FROM auth.users
  WHERE id = _target_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'CDK user account was not found';
  END IF;

  IF _target_user_id = auth.uid() THEN
    RAISE EXCEPTION 'You cannot change your own role';
  END IF;

  IF target_email = 'timothy.ogundele@cdkindustries.com'
     AND _role <> 'super_admin'::public.app_role THEN
    RAISE EXCEPTION 'The designated CDK account must remain a Super Admin';
  END IF;

  IF _role <> 'super_admin'::public.app_role
     AND EXISTS (
       SELECT 1 FROM public.user_roles
       WHERE user_id = _target_user_id AND role = 'super_admin'::public.app_role
     ) THEN
    SELECT count(*) INTO super_admin_count
    FROM public.user_roles
    WHERE role = 'super_admin'::public.app_role;

    IF super_admin_count <= 1 THEN
      RAISE EXCEPTION 'At least one Super Admin must remain';
    END IF;
  END IF;

  DELETE FROM public.user_roles WHERE user_id = _target_user_id;
  INSERT INTO public.user_roles (user_id, role) VALUES (_target_user_id, _role);
END;
$$;
REVOKE ALL ON FUNCTION public.set_cdk_user_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.set_cdk_user_role(uuid, public.app_role) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.sync_cdk_admin_role()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF lower(coalesce(NEW.email, '')) = 'timothy.ogundele@cdkindustries.com' THEN
    DELETE FROM public.user_roles
    WHERE user_id = NEW.id AND role = 'admin'::public.app_role;

    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'super_admin'::public.app_role)
    ON CONFLICT (user_id, role) DO NOTHING;
  ELSIF TG_OP = 'UPDATE' AND lower(coalesce(OLD.email, '')) = 'timothy.ogundele@cdkindustries.com' THEN
    DELETE FROM public.user_roles
    WHERE user_id = NEW.id
      AND role IN ('admin'::public.app_role, 'super_admin'::public.app_role);
  END IF;
  RETURN NEW;
END;
$$;

DELETE FROM public.user_roles
WHERE role = 'admin'::public.app_role
  AND user_id IN (
    SELECT id FROM auth.users
    WHERE lower(coalesce(email, '')) = 'timothy.ogundele@cdkindustries.com'
  );
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'super_admin'::public.app_role
FROM auth.users
WHERE lower(coalesce(email, '')) = 'timothy.ogundele@cdkindustries.com'
ON CONFLICT (user_id, role) DO NOTHING;