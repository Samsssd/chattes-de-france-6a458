"use server";

import { auth } from "@clerk/nextjs/server";
import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { supabaseServer } from "@/lib/supabase/server";
import { TABLES, CatRow } from "@/lib/supabase/tables";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export type DeleteCatResult =
  | { success: true }
  | { success: false; error: string };

export async function deleteCat(id: string): Promise<DeleteCatResult> {
  const { userId } = await auth();

  if (!userId) {
    return { success: false, error: "Vous devez être connectée" };
  }

  const { data, error: fetchError } = await supabaseServer
    .from(TABLES.cats)
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !data) {
    return { success: false, error: "Chatte introuvable" };
  }

  const cat = data as CatRow;

  if (cat.user_id !== userId) {
    return { success: false, error: "Vous ne pouvez pas supprimer cette photo" };
  }

  const { error: deleteError } = await supabaseServer
    .from(TABLES.cats)
    .delete()
    .eq("id", id);

  if (deleteError) {
    return { success: false, error: deleteError.message };
  }

  // Best-effort S3 cleanup
  try {
    const cloudfrontDomain = process.env.AWS_CLOUDFRONT_DOMAIN;
    const bucket = process.env.AWS_S3_BUCKET_NAME;
    if (cloudfrontDomain && bucket && cat.image_url.includes(cloudfrontDomain)) {
      const key = cat.image_url.split(`https://${cloudfrontDomain}/`)[1];
      if (key) {
        await s3.send(
          new DeleteObjectCommand({
            Bucket: bucket,
            Key: key,
          })
        );
      }
    }
  } catch {
    // Ignore cleanup errors; the row is already deleted.
  }

  return { success: true };
}
