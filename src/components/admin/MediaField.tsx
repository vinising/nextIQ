"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { getMediaUrl, isImagePath, isPlaceholder } from "@/lib/media";
import type { FieldKind } from "@/lib/field-types";

interface MediaFieldProps {
  kind: FieldKind;
  label: string;
  value: string;
  targetDir: string;
  onChange: (value: string) => void;
}

async function uploadFiles(
  files: FileList | File[],
  targetDir: string,
  preservePaths: boolean
): Promise<{ path: string; paths: string[] }> {
  const formData = new FormData();
  formData.append("targetDir", targetDir);

  const list = Array.from(files);
  for (const file of list) {
    formData.append("files", file);
    if (preservePaths && "webkitRelativePath" in file && file.webkitRelativePath) {
      formData.append(`path:${file.name}`, file.webkitRelativePath);
    }
  }

  const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
  if (!res.ok) {
    const err = (await res.json()) as { error?: string };
    throw new Error(err.error ?? "Upload failed");
  }
  return res.json() as Promise<{ path: string; paths: string[] }>;
}

export function MediaField({ kind, label, value, targetDir, onChange }: MediaFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const folderRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const url = getMediaUrl(value);
  const showPreview = url && !isPlaceholder(value) && (kind === "image" || kind === "qr") && isImagePath(value);

  async function handleFiles(files: FileList | null, asFolder: boolean) {
    if (!files?.length) return;
    setUploading(true);
    setError(null);
    try {
      const result = await uploadFiles(files, targetDir, asFolder);
      onChange(asFolder || files.length > 1 ? `${result.path.replace(/\/?$/, "")}/` : result.path);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold tracking-wide text-grey uppercase">{label}</label>

      {showPreview && url && (
        <div className="relative h-24 w-24 overflow-hidden rounded-lg border border-beige-dark">
          <Image src={url} alt="" fill className="object-cover" sizes="96px" />
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {(kind === "image" || kind === "qr") && (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-gold hover:bg-beige disabled:opacity-50"
          >
            {uploading ? "Uploading…" : "Choose file…"}
          </button>
        )}

        {kind === "gallery" && (
          <>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-gold hover:bg-beige disabled:opacity-50"
            >
              {uploading ? "Uploading…" : "Add photos…"}
            </button>
            <button
              type="button"
              onClick={() => folderRef.current?.click()}
              disabled={uploading}
              className="rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-gold hover:bg-beige disabled:opacity-50"
            >
              {uploading ? "Uploading…" : "Choose folder…"}
            </button>
          </>
        )}

        {kind === "folder" && (
          <button
            type="button"
            onClick={() => folderRef.current?.click()}
            disabled={uploading}
            className="rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-gold hover:bg-beige disabled:opacity-50"
          >
            {uploading ? "Uploading…" : "Choose folder…"}
          </button>
        )}

        {kind === "video" && (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="rounded-lg border border-gold/40 bg-white px-3 py-1.5 text-xs font-medium text-gold hover:bg-beige disabled:opacity-50"
          >
            {uploading ? "Uploading…" : "Choose video…"}
          </button>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        className="hidden"
        accept={
          kind === "video"
            ? "video/mp4,video/webm,video/quicktime"
            : "image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        }
        multiple={kind === "gallery"}
        onChange={(e) => void handleFiles(e.target.files, kind === "folder")}
      />
      <input
        ref={folderRef}
        type="file"
        className="hidden"
        multiple
        // @ts-expect-error webkitdirectory is non-standard but widely supported
        webkitdirectory=""
        onChange={(e) => void handleFiles(e.target.files, true)}
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste a URL / path manually"
        className="w-full rounded-lg border border-beige-dark bg-white px-3 py-2 text-sm"
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
