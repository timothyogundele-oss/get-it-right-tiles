REVOKE INSERT, UPDATE, DELETE ON TABLE public.user_roles FROM authenticated;
DROP POLICY IF EXISTS "Super admins can add roles" ON public.user_roles;
DROP POLICY IF EXISTS "Super admins can update roles" ON public.user_roles;
DROP POLICY IF EXISTS "Super admins can remove roles" ON public.user_roles;
GRANT SELECT ON TABLE public.user_roles TO authenticated;