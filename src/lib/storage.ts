import "server-only";

const BUCKET = "catalog";
const ALLOWED = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
} as const;
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key)
    throw new Error(
      "Photo upload is not configured: set SUPABASE_URL and SUPABASE_SECRET_KEY.",
    );
  return { url, headers: { apikey: key, Authorization: `Bearer ${key}` } };
}

export function storageConfigured() {
  return !!process.env.SUPABASE_URL && !!process.env.SUPABASE_SECRET_KEY;
}

/** Creates the public catalog bucket the first time a photo is uploaded. */
async function ensureBucket() {
  const { url, headers } = config();
  const res = await fetch(`${url}/storage/v1/bucket`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({
      id: BUCKET,
      name: BUCKET,
      public: true,
      file_size_limit: MAX_IMAGE_BYTES,
      allowed_mime_types: Object.keys(ALLOWED),
    }),
  });
  if (
    !res.ok &&
    res.status !== 409 &&
    !(await res.text()).includes("already exists")
  ) {
    throw new Error(`Could not create the photo bucket (${res.status}).`);
  }
}

/** Uploads a product photo and returns its public URL. */
export async function uploadProductImage(file: File, slug: string) {
  const ext = ALLOWED[file.type as keyof typeof ALLOWED];
  if (!ext) throw new Error("Use a JPG, PNG, WebP or AVIF photo.");
  if (file.size > MAX_IMAGE_BYTES)
    throw new Error(
      "The photo is larger than 4 MB. Export a smaller version and try again.",
    );

  const { url, headers } = config();
  const path = `products/${slug}-${Date.now().toString(36)}.${ext}`;
  const put = () =>
    fetch(`${url}/storage/v1/object/${BUCKET}/${path}`, {
      method: "POST",
      headers: {
        ...headers,
        "Content-Type": file.type,
        "Cache-Control": "31536000",
        "x-upsert": "false",
      },
      body: file,
    });

  let res = await put();
  if (res.status === 404 || res.status === 400) {
    const body = await res.text();
    if (/bucket/i.test(body)) {
      await ensureBucket();
      res = await put();
    } else throw new Error(`Photo upload failed: ${body.slice(0, 120)}`);
  }
  if (!res.ok) throw new Error(`Photo upload failed (${res.status}).`);
  return `${url}/storage/v1/object/public/${BUCKET}/${path}`;
}
