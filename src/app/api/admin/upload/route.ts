import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { uploadMedia } from "@/lib/content-store";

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

  const uploadInputs = [];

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

    uploadInputs.push({
      name: file.name,
      buffer: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
      relativePath: safeRelative,
    });
  }

  try {
    const result = await uploadMedia(uploadInputs, targetDir);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
