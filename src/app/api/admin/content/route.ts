import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CONTENT_FILES, readAllContent } from "@/lib/content-fs";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    files: CONTENT_FILES,
    content: readAllContent(),
  });
}
