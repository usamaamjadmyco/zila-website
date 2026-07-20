import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { createUploadUrl, isS3Configured } from "@/lib/s3";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function POST(request: NextRequest) {
  const store = await cookies();
  const authed = await verifySessionToken(store.get(ADMIN_COOKIE)?.value);
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isS3Configured()) {
    return NextResponse.json(
      {
        error:
          "Image storage is not configured. Add R2 (or AWS S3) credentials to the environment, or paste image URLs directly.",
      },
      { status: 400 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    filename?: string;
    contentType?: string;
  } | null;

  if (!body?.filename || !body?.contentType) {
    return NextResponse.json({ error: "filename and contentType required" }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(body.contentType)) {
    return NextResponse.json(
      { error: "Only JPEG, PNG, WebP or AVIF images are allowed." },
      { status: 400 },
    );
  }

  try {
    const { uploadUrl, publicUrl } = await createUploadUrl(body.filename, body.contentType);
    return NextResponse.json({ uploadUrl, publicUrl });
  } catch (err) {
    console.error("Presign failed:", err);
    return NextResponse.json({ error: "Failed to create upload URL" }, { status: 500 });
  }
}
