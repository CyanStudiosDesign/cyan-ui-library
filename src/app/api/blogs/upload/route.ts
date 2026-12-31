import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { firebaseConfig } from "@/lib/firebase";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

async function verifyFirebaseIdToken(
  idToken: string,
): Promise<{ uid: string; email?: string } | null> {
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseConfig.apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      users?: { localId?: string; email?: string }[];
    };
    const user = data.users?.[0];
    if (!user?.localId) return null;
    return { uid: user.localId, email: user.email };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization") ?? "";
  const idToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  if (!idToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await verifyFirebaseIdToken(idToken);
  if (!user) {
    return NextResponse.json({ error: "Invalid auth token" }, { status: 401 });
  }

  const allowedUid = process.env.BLOG_ADMIN_UID?.trim();
  const allowedEmail = process.env.BLOG_ADMIN_EMAIL?.trim().toLowerCase();
  if (allowedUid && user.uid !== allowedUid) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (allowedEmail && user.email?.toLowerCase() !== allowedEmail) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const accountId =
    process.env.R2_ACCOUNT_ID ?? "79ebb8292daa3d27757e22896a1ce9c4";
  const bucket = process.env.R2_BUCKET_NAME ?? "cyan-blogs";
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const publicUrl = (
    process.env.R2_PUBLIC_URL ??
    "https://pub-84f99d9286a64c78918b4b67f5bc1c94.r2.dev"
  ).replace(/\/+$/, "");

  if (!accessKeyId || !secretAccessKey) {
    return NextResponse.json(
      {
        error:
          "R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY are not configured in .env",
      },
      { status: 500 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const folderRaw = formData.get("folder");
  const folder =
    typeof folderRaw === "string" && /^[a-z0-9/_-]+$/i.test(folderRaw)
      ? folderRaw.replace(/^\/+|\/+$/g, "")
      : "blogs";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { error: "Only image files are allowed" },
      { status: 400 },
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image must be 10 MB or smaller" },
      { status: 400 },
    );
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const key = `${folder}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const s3 = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: file.type || "image/png",
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return NextResponse.json({ url: `${publicUrl}/${key}` });
}
