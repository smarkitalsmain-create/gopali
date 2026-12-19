import "server-only";
import fs from "node:fs";
import path from "node:path";
import { images, type ImageKey } from "@/content/images";
import type { ImageAsset } from "./types";

export interface ResolvedImage extends ImageAsset {
  key: ImageKey;
  available: boolean;
}

const cache = new Map<string, boolean>();

/** True when the photograph exists in /public. Checked on the server only. */
function exists(src: string) {
  if (process.env.NODE_ENV === "production" && cache.has(src)) return cache.get(src)!;
  let ok = false;
  try {
    ok = fs.statSync(path.join(process.cwd(), "public", src)).isFile();
  } catch {
    ok = false;
  }
  cache.set(src, ok);
  return ok;
}

export function resolveImage(key: ImageKey): ResolvedImage {
  const asset: ImageAsset = images[key];
  return { ...asset, key, available: exists(asset.src) };
}

/** Whether a photograph has been supplied, so layouts can adapt. */
export function hasImage(key: ImageKey) {
  return resolveImage(key).available;
}

export function missingImages() {
  return (Object.keys(images) as ImageKey[]).map(resolveImage).filter((i) => !i.available);
}
