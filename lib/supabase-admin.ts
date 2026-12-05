import "server-only";
import { createClient } from "@supabase/supabase-js";

export const PUBLIC_DOCUMENT_BUCKET = "public-documents";
export const PRIVATE_DOCUMENT_BUCKET = "private-documents";
export const MAX_PDF_UPLOAD_BYTES = 10 * 1024 * 1024;

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

export function getSupabaseAdmin() {
  if (!SUPABASE_URL || !SECRET_KEY) {
    throw new Error("Supabase server configuration is missing (NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY).");
  }
  return createClient(SUPABASE_URL, SECRET_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export function getPublicFileUrl(
  bucket: "gallery" | "documents" | "public-documents" | "private-documents",
  path: string
) {
  if (!SUPABASE_URL || !PUBLISHABLE_KEY) return "";
  return createClient(SUPABASE_URL, PUBLISHABLE_KEY).storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

export function getPublicDocumentUrl(path: string) {
  const candidates = [PUBLIC_DOCUMENT_BUCKET, "documents"] as const;
  for (const bucket of candidates) {
    const publicUrl = getPublicFileUrl(bucket, path);
    if (publicUrl) return publicUrl;
  }
  return "";
}

export async function createPrivateSignedUrl(
  path: string,
  bucket = PRIVATE_DOCUMENT_BUCKET,
  expiresInSeconds = 60
) {
  if (!SUPABASE_URL || !SECRET_KEY) return null;

  const { data, error } = await getSupabaseAdmin()
    .storage.from(bucket)
    .createSignedUrl(path, expiresInSeconds);

  if (error || !data) return null;
  return data.signedUrl;
}