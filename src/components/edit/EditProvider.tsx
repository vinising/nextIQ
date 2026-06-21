"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ContentFileName } from "@/lib/content-files";
import { contentFileFromPath, getAtPath, setAtPath } from "@/lib/edit-path";

type ContentMap = Record<ContentFileName, unknown>;

interface EditContextValue {
  editMode: true;
  content: ContentMap;
  getString: (path: string) => string;
  set: (path: string, value: unknown) => void;
  dirtyFiles: Set<ContentFileName>;
  saveAll: () => Promise<void>;
  saving: boolean;
  message: string | null;
  error: string | null;
}

const EditContext = createContext<EditContextValue | null>(null);

export function useEditOptional() {
  return useContext(EditContext);
}

export function useEdit() {
  const ctx = useContext(EditContext);
  if (!ctx) throw new Error("useEdit requires EditProvider");
  return ctx;
}

export function EditProvider({
  initialContent,
  children,
}: {
  initialContent: ContentMap;
  children: React.ReactNode;
}) {
  const [content, setContent] = useState<ContentMap>(initialContent);
  const [dirtyFiles, setDirtyFiles] = useState<Set<ContentFileName>>(new Set());
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getString = useCallback(
    (path: string) => {
      const file = contentFileFromPath(path) as ContentFileName;
      const subpath = path.slice(file.length + 1);
      const val = subpath ? getAtPath(content[file], subpath) : content[file];
      return typeof val === "string" ? val : "";
    },
    [content]
  );

  const set = useCallback((path: string, value: unknown) => {
    const file = contentFileFromPath(path) as ContentFileName;
    setContent((prev) => ({
      ...prev,
      [file]: setAtPath(prev[file], path.slice(file.length + 1), value),
    }));
    setDirtyFiles((prev) => new Set(prev).add(file));
    setMessage(null);
    setError(null);
  }, []);

  const saveAll = useCallback(async () => {
    if (dirtyFiles.size === 0) {
      setMessage("No changes to save.");
      return;
    }
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      for (const file of dirtyFiles) {
        const res = await fetch(`/api/admin/content/${file}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(content[file]),
        });
        if (!res.ok) throw new Error(`Failed to save ${file}`);
      }
      setDirtyFiles(new Set());
      setMessage("All changes saved.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }, [content, dirtyFiles]);

  const value = useMemo<EditContextValue>(
    () => ({
      editMode: true,
      content,
      getString,
      set,
      dirtyFiles,
      saveAll,
      saving,
      message,
      error,
    }),
    [content, dirtyFiles, error, getString, message, saveAll, saving, set]
  );

  return <EditContext.Provider value={value}>{children}</EditContext.Provider>;
}
