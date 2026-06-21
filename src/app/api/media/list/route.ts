import { NextRequest, NextResponse } from "next/server";
import { listMediaFolder } from "@/lib/content-store";

export async function GET(request: NextRequest) {
  const folderParam = request.nextUrl.searchParams.get("path");
  if (!folderParam || !folderParam.startsWith("/uploads/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  try {
    const files = await listMediaFolder(folderParam);
    return NextResponse.json({ files });
  } catch {
    return NextResponse.json({ error: "Path not allowed" }, { status: 403 });
  }
}
