import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".avif",
  ".svg",
  ".mp4",
  ".webm",
  ".mov",
  ".m4v",
  ".pdf",
]);

function sanitizeSegment(segment: string): string {
  return segment.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const targetDir = sanitizeSegment(String(formData.get("targetDir") ?? "misc"));
  const files = formData.getAll("files").filter((entry): entry is File => entry instanceof File);

  if (files.length === 0) {
    return NextResponse.json({ error: "No files provided" }, { status: 400 });
  }

  const destRoot = path.join(UPLOADS_DIR, targetDir);
  fs.mkdirSync(destRoot, { recursive: true });

  const savedPaths: string[] = [];

  for (const file of files) {
    const relativePath = String(formData.get(`path:${file.name}`) ?? file.name);
    const safeRelative = relativePath
      .split(/[/\\]/)
      .map(sanitizeSegment)
      .filter(Boolean)
      .join("/");

    const ext = path.extname(safeRelative).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: `File type not allowed: ${ext || "(none)"}` },
        { status: 400 }
      );
    }

    const destPath = path.join(destRoot, safeRelative);
    const resolved = path.resolve(destPath);
    if (!resolved.startsWith(path.resolve(destRoot))) {
      return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
    }

    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(destPath, buffer);

    savedPaths.push(`/uploads/${targetDir}/${safeRelative}`);
  }

  const folderPath = `/uploads/${targetDir}/`;
  const primaryPath = savedPaths[0] ?? folderPath;

  return NextResponse.json({
    path: files.length === 1 ? primaryPath : folderPath,
    paths: savedPaths,
    folderPath,
  });
}
