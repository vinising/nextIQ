import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif|svg)$/i;

export async function GET(request: NextRequest) {
  const folderParam = request.nextUrl.searchParams.get("path");
  if (!folderParam || !folderParam.startsWith("/uploads/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  const folder = folderParam;

  const diskPath = path.join(PUBLIC_DIR, folder.replace(/^\//, ""));
  const resolved = path.resolve(diskPath);

  if (!resolved.startsWith(path.resolve(PUBLIC_DIR, "uploads"))) {
    return NextResponse.json({ error: "Path not allowed" }, { status: 403 });
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
    return NextResponse.json({ files: [] });
  }

  const files: string[] = [];

  function walk(dir: string, prefix: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, rel);
      } else if (IMAGE_EXT.test(entry.name)) {
        files.push(`${folder.replace(/\/$/, "")}/${rel}`);
      }
    }
  }

  walk(resolved, "");
  files.sort();

  return NextResponse.json({ files });
}
