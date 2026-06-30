import "server-only";

import fs from "fs";
import path from "path";
import {
  readContentFile as readContentFileLocal,
  writeContentFile as writeContentFileLocal,
  readAllContent as readAllContentLocal,
} from "./content-fs";
import {
  readContentFromBlob,
  writeContentToBlob,
  uploadMediaToBlob,
  listMediaFolderFromBlob,
  type UploadFileInput,
  type UploadResult,
} from "./content-blob";
import { CONTENT_FILES, type ContentFileName } from "./content-files";

export type { UploadFileInput, UploadResult };

const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif|svg)$/i;
const VIDEO_EXT = /\.(mp4|webm|mov|m4v)$/i;
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const PUBLIC_DIR = path.join(process.cwd(), "public");

export function isBlobStorageEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function readContentFile<T = unknown>(name: ContentFileName): Promise<T> {
  if (isBlobStorageEnabled()) {
    const fromBlob = await readContentFromBlob<T>(name);
    if (fromBlob !== null) return fromBlob;
  }
  return readContentFileLocal<T>(name);
}

export async function writeContentFile(name: ContentFileName, data: unknown): Promise<void> {
  if (isBlobStorageEnabled()) {
    await writeContentToBlob(name, data);
    return;
  }
  writeContentFileLocal(name, data);
}

export async function readAllContent(): Promise<Record<ContentFileName, unknown>> {
  if (isBlobStorageEnabled()) {
    const entries = await Promise.all(
      CONTENT_FILES.map(async (name) => [name, await readContentFile(name)] as const)
    );
    return Object.fromEntries(entries) as Record<ContentFileName, unknown>;
  }
  return readAllContentLocal();
}

export async function uploadMedia(
  files: UploadFileInput[],
  targetDir: string
): Promise<UploadResult> {
  if (isBlobStorageEnabled()) {
    return uploadMediaToBlob(files, targetDir);
  }

  const destRoot = path.join(UPLOADS_DIR, targetDir);
  fs.mkdirSync(destRoot, { recursive: true });

  const savedPaths: string[] = [];

  for (const file of files) {
    const destPath = path.join(destRoot, file.relativePath);
    const resolved = path.resolve(destPath);
    if (!resolved.startsWith(path.resolve(destRoot))) {
      throw new Error("Invalid file path");
    }

    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.writeFileSync(destPath, file.buffer);
    savedPaths.push(`/uploads/${targetDir}/${file.relativePath}`);
  }

  const folderPath = `/uploads/${targetDir}/`;
  const primaryPath = savedPaths[0] ?? folderPath;

  return {
    path: files.length === 1 ? primaryPath : folderPath,
    paths: savedPaths,
    folderPath,
  };
}

export async function listMediaFolder(folderPath: string): Promise<string[]> {
  if (isBlobStorageEnabled()) {
    return listMediaFolderFromBlob(folderPath);
  }

  const diskPath = path.join(PUBLIC_DIR, folderPath.replace(/^\//, ""));
  const resolved = path.resolve(diskPath);

  if (!resolved.startsWith(path.resolve(PUBLIC_DIR, "uploads"))) {
    throw new Error("Path not allowed");
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
    return [];
  }

  const files: string[] = [];

  function walk(dir: string, prefix: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        const name = entry.name.toLowerCase();
        if (name === "qr" || name === "qrcode" || name === "qr-code") continue;
        walk(full, rel);
      } else if (IMAGE_EXT.test(entry.name) || VIDEO_EXT.test(entry.name)) {
        files.push(`${folderPath.replace(/\/$/, "")}/${rel}`);
      }
    }
  }

  walk(resolved, "");
  files.sort();
  return files;
}
