import "server-only";

import { head, list, put } from "@vercel/blob";
import type { ContentFileName } from "./content-files";

const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif|svg)$/i;

function contentPathname(name: ContentFileName): string {
  return `content/${name}.json`;
}

export async function readContentFromBlob<T>(name: ContentFileName): Promise<T | null> {
  try {
    const meta = await head(contentPathname(name));
    const res = await fetch(meta.url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function writeContentToBlob(name: ContentFileName, data: unknown): Promise<void> {
  await put(contentPathname(name), `${JSON.stringify(data, null, 2)}\n`, {
    access: "public",
    addRandomSuffix: false,
    contentType: "application/json",
  });
}

export interface UploadFileInput {
  name: string;
  buffer: Buffer;
  contentType: string;
  relativePath: string;
}

export interface UploadResult {
  path: string;
  paths: string[];
  folderPath: string;
}

export async function uploadMediaToBlob(
  files: UploadFileInput[],
  targetDir: string
): Promise<UploadResult> {
  const savedPaths: string[] = [];

  for (const file of files) {
    const pathname = `uploads/${targetDir}/${file.relativePath}`;
    const blob = await put(pathname, file.buffer, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.contentType || undefined,
    });
    savedPaths.push(blob.url);
  }

  const folderPath = `/uploads/${targetDir}/`;
  const primaryPath = savedPaths[0] ?? folderPath;

  return {
    path: files.length === 1 ? primaryPath : folderPath,
    paths: savedPaths,
    folderPath,
  };
}

export async function listMediaFolderFromBlob(folderPath: string): Promise<string[]> {
  const prefix = `${folderPath.replace(/^\//, "").replace(/\/$/, "")}/`;
  const { blobs } = await list({ prefix });

  return blobs
    .filter((blob) => IMAGE_EXT.test(blob.pathname))
    .map((blob) => blob.url)
    .sort();
}
