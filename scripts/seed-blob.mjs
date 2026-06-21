/**
 * One-time seed: upload committed content/*.json and public/uploads/** to Vercel Blob.
 *
 * Usage:
 *   vercel env pull .env.local
 *   npm run seed-blob
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { put } from "@vercel/blob";

const ROOT = process.cwd();
const CONTENT_DIR = join(ROOT, "content");
const UPLOADS_DIR = join(ROOT, "public", "uploads");

async function uploadContentFiles() {
  for (const file of readdirSync(CONTENT_DIR)) {
    if (!file.endsWith(".json")) continue;
    const pathname = `content/${file}`;
    await put(pathname, readFileSync(join(CONTENT_DIR, file)), {
      access: "public",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    console.log(`Uploaded ${pathname}`);
  }
}

async function uploadUploads(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await uploadUploads(full);
      continue;
    }
    if (entry.name.startsWith(".")) continue;

    const rel = relative(UPLOADS_DIR, full).replace(/\\/g, "/");
    const pathname = `uploads/${rel}`;
    await put(pathname, readFileSync(full), {
      access: "public",
      addRandomSuffix: false,
    });
    console.log(`Uploaded ${pathname}`);
  }
}

async function main() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("BLOB_READ_WRITE_TOKEN is required. Run: vercel env pull .env.local");
    process.exit(1);
  }

  await uploadContentFiles();

  if (statSync(UPLOADS_DIR).isDirectory()) {
    await uploadUploads(UPLOADS_DIR);
  }

  console.log("Blob seed complete.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
