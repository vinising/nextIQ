"use client";

import type { ContentFileName } from "@/lib/content-files";
import { EditProvider } from "@/components/edit/EditProvider";
import { EditToolbar } from "@/components/edit/EditToolbar";

type ContentMap = Record<ContentFileName, unknown>;

export function AdminShell({
  initialContent,
  children,
}: {
  initialContent: ContentMap;
  children: React.ReactNode;
}) {
  return (
    <EditProvider initialContent={initialContent}>
      <EditToolbar />
      {children}
    </EditProvider>
  );
}
