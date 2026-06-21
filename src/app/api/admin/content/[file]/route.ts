import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  isContentFileName,
  readContentFile,
  writeContentFile,
  type ContentFileName,
} from "@/lib/content-fs";

type RouteContext = { params: Promise<{ file: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { file } = await context.params;
  if (!isContentFileName(file)) {
    return NextResponse.json({ error: "Unknown content file" }, { status: 404 });
  }

  return NextResponse.json(readContentFile(file as ContentFileName));
}

export async function PUT(request: NextRequest, context: RouteContext) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { file } = await context.params;
  if (!isContentFileName(file)) {
    return NextResponse.json({ error: "Unknown content file" }, { status: 404 });
  }

  try {
    const body = await request.json();
    writeContentFile(file as ContentFileName, body);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
