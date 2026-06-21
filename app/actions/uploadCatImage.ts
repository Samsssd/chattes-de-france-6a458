"use server";

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5 Mo

export async function uploadCatImage(formData: FormData): Promise<string> {
  const file = formData.get("file");

  if (!(file instanceof File)) {
    throw new Error("Aucun fichier fourni");
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Format d'image non supporté (JPEG, PNG, WebP acceptés)");
  }

  if (file.size > MAX_SIZE) {
    throw new Error("L'image ne doit pas dépasser 5 Mo");
  }

  const prefix = process.env.APP_STORAGE_PREFIX;
  const bucket = process.env.AWS_S3_BUCKET_NAME;
  const cloudfrontDomain = process.env.AWS_CLOUDFRONT_DOMAIN;

  if (!prefix || !bucket || !cloudfrontDomain) {
    throw new Error("Configuration de stockage manquante");
  }

  const extension = file.name.split(".").pop() || "jpg";
  const key = `${prefix}/${crypto.randomUUID()}.${extension}`;

  const arrayBuffer = await file.arrayBuffer();

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: Buffer.from(arrayBuffer),
      ContentType: file.type,
    })
  );

  return `https://${cloudfrontDomain}/${key}`;
}
