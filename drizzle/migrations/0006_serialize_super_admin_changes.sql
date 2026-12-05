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

  PERFORM pg_advisory_xact_lock(hashtextextended('cdk.super-admin.role-management', 0));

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