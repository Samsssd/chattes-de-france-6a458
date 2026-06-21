CREATE TABLE IF NOT EXISTS public.app_1ad3f0_cats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  image_url text NOT NULL,
  user_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_1ad3f0_cats TO anon, authenticated;

ALTER TABLE public.app_1ad3f0_cats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "app_1ad3f0_cats_all" ON public.app_1ad3f0_cats;
CREATE POLICY "app_1ad3f0_cats_all" ON public.app_1ad3f0_cats
  FOR ALL TO anon, authenticated
  USING (true)
  WITH CHECK (true);
