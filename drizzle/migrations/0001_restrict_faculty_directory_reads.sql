DROP POLICY IF EXISTS "Authenticated users can view faculty" ON public.faculty;
CREATE POLICY "Staff can view faculty directory"
  ON public.faculty
  FOR SELECT
  TO authenticated
  USING ((SELECT public.is_staff((SELECT auth.uid()))));