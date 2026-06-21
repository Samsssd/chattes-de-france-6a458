import { createClient } from "@supabase/supabase-js";
import { Database } from "@/lib/supabase/database";

const supabaseUrl =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error("Missing Supabase server environment variables");
}

export const supabaseServer = createClient<Database>(
  supabaseUrl,
  supabaseServiceRoleKey
);
