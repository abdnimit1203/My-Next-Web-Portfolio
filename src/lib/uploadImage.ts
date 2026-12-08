import imageCompression from "browser-image-compression";
import { authedFetch } from "./authClient";

// Every upload nests under one root folder in the ImageKit media library.
// This is the only place the root is added: callers pass just their subfolder.
const ROOT_FOLDER = "/portfolio";

export type UploadFolder = "/projects" | "/testimonials" | "/skills" | "/socials" | "/hero" | "/misc";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_INPUT_BYTES = 20 * 1024 * 1024;

interface ImageKitAuth {
  token: string;
  expire: number;
  signature: string;
  publicKey: string;
}

async function compress(file: File): Promise<File> {
  // Small files go up untouched: re-encoding them can make them bigger.
  if (file.size <= 1.5 * 1024 * 1024 || file.type === "image/gif") return file;
  try {
    // Project screenshots have small UI text, so keep more pixels than a photo would need.
    return await imageCompression(file, { maxSizeMB: 1.5, maxWidthOrHeight: 2200, initialQuality: 0.88, useWebWorker: true });
  } catch {
    return file;
  }
}

/** Compresses in the browser, then uploads straight to ImageKit with
 * short-lived signed params from our API (the private key stays server-side). */
export async function uploadImage(file: File, folder: UploadFolder = "/misc"): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) throw new Error("Only JPG, PNG, WebP or GIF images can be uploaded.");
  if (file.size > MAX_INPUT_BYTES) throw new Error("Image is too large (max 20 MB before compression).");

  const ready = await compress(file);

  const authRes = await authedFetch("/admin/uploads/imagekit-auth");
  if (!authRes.ok) throw new Error("Could not get upload permission from the server.");
  const auth = (await authRes.json()) as ImageKitAuth;

  const form = new FormData();
  form.append("file", ready, file.name);
  form.append("fileName", file.name);
  form.append("publicKey", auth.publicKey);
  form.append("signature", auth.signature);
  form.append("expire", String(auth.expire));
  form.append("token", auth.token);
  form.append("folder", `${ROOT_FOLDER}${folder}`);
  form.append("useUniqueFileName", "true");

  const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", { method: "POST", body: form });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? "Upload failed.");
  }
  const data = (await res.json()) as { url: string };
  return data.url;
}
