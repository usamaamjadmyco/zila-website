import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/**
 * Image storage via any S3-compatible service.
 * - Cloudflare R2 (preferred): set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID,
 *   R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, R2_PUBLIC_URL
 * - AWS S3: set AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION,
 *   S3_BUCKET_NAME
 */

function isR2Configured(): boolean {
  return Boolean(
    process.env.R2_ACCOUNT_ID &&
      process.env.R2_ACCESS_KEY_ID &&
      process.env.R2_SECRET_ACCESS_KEY &&
      process.env.R2_BUCKET_NAME &&
      process.env.R2_PUBLIC_URL,
  );
}

function isAwsConfigured(): boolean {
  return Boolean(
    process.env.AWS_ACCESS_KEY_ID &&
      process.env.AWS_SECRET_ACCESS_KEY &&
      process.env.AWS_REGION &&
      process.env.S3_BUCKET_NAME,
  );
}

export function isS3Configured(): boolean {
  return isR2Configured() || isAwsConfigured();
}

let client: S3Client | null = null;

function getClient(): S3Client {
  if (!client) {
    client = isR2Configured()
      ? new S3Client({
          region: "auto",
          endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
          credentials: {
            accessKeyId: process.env.R2_ACCESS_KEY_ID!,
            secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
          },
        })
      : new S3Client({ region: process.env.AWS_REGION });
  }
  return client;
}

/**
 * Returns a presigned PUT URL for direct browser upload, plus the public URL
 * the object will have once uploaded.
 */
export async function createUploadUrl(
  filename: string,
  contentType: string,
): Promise<{ uploadUrl: string; publicUrl: string }> {
  const safeName = filename.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
  const key = `products/${crypto.randomUUID()}-${safeName}`;

  const bucket = isR2Configured()
    ? process.env.R2_BUCKET_NAME!
    : process.env.S3_BUCKET_NAME!;

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
  });
  const uploadUrl = await getSignedUrl(getClient(), command, { expiresIn: 300 });

  const publicUrl = isR2Configured()
    ? `${process.env.R2_PUBLIC_URL!.replace(/\/$/, "")}/${key}`
    : `https://${bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

  return { uploadUrl, publicUrl };
}
