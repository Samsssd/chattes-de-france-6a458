"use server";

import { auth } from "@clerk/nextjs/server";
import { catInsertSchema } from "@/lib/schemas/cat";
import { supabaseServer } from "@/lib/supabase/server";
import { TABLES, CatRow } from "@/lib/supabase/tables";

export type CreateCatResult =
  | { success: true; cat: CatRow }
  | { success: false; error: string };

export async function createCat(formData: FormData): Promise<CreateCatResult> {
  const { userId } = await auth();

  if (!userId) {
    return { success: false, error: "Vous devez être connectée" };
  }

  const raw = {
    name: formData.get("name") as string,
    description: (formData.get("description") as string) || undefined,
    image_url: formData.get("image_url") as string,
  };

  const parsed = catInsertSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const insert = {
    ...parsed.data,
    description: parsed.data.description || null,
    user_id: userId,
  };

  const { data, error } = await supabaseServer
    .from(TABLES.cats)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .insert(insert as any)
    .select()
    .single();

  if (error || !data) {
    return {
      success: false,
      error: error?.message || "Erreur lors de la création",
    };
  }

  return { success: true, cat: data as CatRow };
}
