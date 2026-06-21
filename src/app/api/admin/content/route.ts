import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CONTENT_FILES } from "@/lib/content-files";
import { readAllContent } from "@/lib/content-store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    files: CONTENT_FILES,
    content: await readAllContent(),
  });
}
