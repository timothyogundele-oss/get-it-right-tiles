CREATE POLICY "Published CDK project photos are visible"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
  bucket_id = 'cdk-project-images'
  AND EXISTS (
    SELECT 1
    FROM public.projects AS p
    WHERE p.image_url = storage.objects.name
      AND p.published = true
  )
);

CREATE POLICY "CDK administrators can view project photos"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'cdk-project-images'
  AND public.is_cdk_admin()
);

CREATE POLICY "CDK administrators can upload project photos"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'cdk-project-images'
  AND public.is_cdk_admin()
);

CREATE POLICY "CDK administrators can replace project photos"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'cdk-project-images'
  AND public.is_cdk_admin()
)
WITH CHECK (
  bucket_id = 'cdk-project-images'
  AND public.is_cdk_admin()
);

CREATE POLICY "CDK administrators can remove project photos"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'cdk-project-images'
  AND public.is_cdk_admin()
);