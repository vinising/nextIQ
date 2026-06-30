"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ResolvedMedia } from "@/components/ui/ResolvedMedia";
import { useEditOptional } from "./EditProvider";
import { inferFieldKind } from "@/lib/field-types";
import {
  getMediaUrl,
  isPlaceholder,
  isUploadDirectory,
  uploadTargetDirFromPath,
} from "@/lib/media";

async function uploadFiles(
  files: FileList | File[],
  targetDir: string
): Promise<{ path: string; folderPath: string }> {
  const formData = new FormData();
  formData.append("targetDir", targetDir);

  for (const file of Array.from(files)) {
    formData.append("files", file);
  }

  const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
  if (!res.ok) {
    const err = (await res.json()) as { error?: string };
    throw new Error(err.error ?? "Upload failed");
  }
  return res.json() as Promise<{ path: string; folderPath: string }>;
}

function normalizeFolderPath(path: string): string {
  const url = getMediaUrl(path);
  if (!url) return path;
  return url.endsWith("/") ? url : `${url}/`;
}

interface ContentMediaProps {
  value: string;
  label: string;
  path?: string;
  aspect?: "video" | "square" | "wide" | "portrait";
  className?: string;
}

export function ContentMedia({ value, label, path, aspect = "wide", className = "" }: ContentMediaProps) {
  const edit = useEditOptional();
  const liveValue = edit && path ? edit.getString(path) : value;
  const fileRef = useRef<HTMLInputElement>(null);
  const folderRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  const fieldKey = path?.split(".").pop()?.replace(/\[\d+\]/, "") ?? "";
  const kind = path ? inferFieldKind(fieldKey, liveValue) : "image";
  const defaultTargetDir = path?.replace(/\./g, "-").replace(/\[|\]/g, "") ?? "misc";

  useEffect(() => {
    if (kind !== "gallery" || isPlaceholder(liveValue) || !isUploadDirectory(liveValue)) {
      setGalleryImages([]);
      return;
    }
    const folderPath = normalizeFolderPath(liveValue);
    fetch(`/api/media/list?path=${encodeURIComponent(folderPath)}`)
      .then((res) => res.json())
      .then((data: { files?: string[] }) => setGalleryImages(data.files ?? []))
      .catch(() => setGalleryImages([]));
  }, [kind, liveValue]);

  function resolveTargetDir(): string {
    const existing = uploadTargetDirFromPath(liveValue);
    return existing ?? defaultTargetDir;
  }

  async function handleGalleryUpload(files: FileList | null) {
    if (!files?.length || !edit || !path) return;
    setUploading(true);
    try {
      const result = await uploadFiles(files, resolveTargetDir());
      const folder = normalizeFolderPath(result.folderPath || result.path);
      edit.set(path, folder);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSingleUpload(files: FileList | null) {
    if (!files?.length || !edit || !path) return;
    setUploading(true);
    try {
      const result = await uploadFiles(files, defaultTargetDir);
      edit.set(path, files.length > 1 ? normalizeFolderPath(result.folderPath || result.path) : result.path);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleFolderUpload(files: FileList | null) {
    if (!files?.length || !edit || !path) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("targetDir", resolveTargetDir());
      for (const file of Array.from(files)) {
        formData.append("files", file);
        if ("webkitRelativePath" in file && file.webkitRelativePath) {
          formData.append(`path:${file.name}`, file.webkitRelativePath);
        }
      }
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const result = (await res.json()) as { folderPath: string };
      edit.set(path, normalizeFolderPath(result.folderPath));
    } finally {
      setUploading(false);
      if (folderRef.current) folderRef.current.value = "";
    }
  }

  if (!edit || !path) {
    return <ResolvedMedia value={liveValue} label={label} aspect={aspect} className={className} />;
  }

  const placeholderForGallery = "[UPLOAD PROJECT PHOTO FOLDER HERE]";

  return (
    <div className={`group relative ${className}`} data-editable>
      <ResolvedMedia
        value={liveValue}
        label={label}
        aspect={aspect}
        className="rounded-xl"
        activeIndex={kind === "gallery" ? galleryIndex : undefined}
        onIndexChange={kind === "gallery" ? setGalleryIndex : undefined}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        {uploading ? (
          <p className="text-xs font-medium text-white">Uploading…</p>
        ) : (
          <>
            {kind === "gallery" && (
              <>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-foreground shadow hover:bg-beige"
                  >
                    Add photos…
                  </button>
                  <button
                    type="button"
                    onClick={() => folderRef.current?.click()}
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-foreground shadow hover:bg-beige"
                  >
                    Choose folder…
                  </button>
                </div>
                {galleryImages.length > 0 && (
                  <div className="flex max-w-[90%] gap-1 overflow-x-auto rounded-lg bg-black/30 p-1">
                    {galleryImages.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setGalleryIndex(i)}
                        className={`relative h-10 w-10 shrink-0 overflow-hidden rounded border-2 ${
                          i === galleryIndex ? "border-white" : "border-transparent opacity-70"
                        }`}
                      >
                        <Image src={src} alt="" fill className="object-cover" sizes="40px" />
                      </button>
                    ))}
                  </div>
                )}
                {galleryImages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => edit.set(path, placeholderForGallery)}
                    className="text-[10px] text-white/80 underline hover:text-white"
                  >
                    Clear all photos
                  </button>
                )}
              </>
            )}
            {(kind === "image" || kind === "qr" || kind === "video") && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-foreground shadow hover:bg-beige"
              >
                {kind === "video" ? "Choose video…" : "Choose file…"}
              </button>
            )}
            {kind === "folder" && (
              <button
                type="button"
                onClick={() => folderRef.current?.click()}
                className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-foreground shadow hover:bg-beige"
              >
                Choose folder…
              </button>
            )}
          </>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        className="hidden"
        multiple={kind === "gallery"}
        accept={
          kind === "video"
            ? "video/mp4,video/webm,video/quicktime"
            : "image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        }
        onChange={(e) =>
          void (kind === "gallery" ? handleGalleryUpload(e.target.files) : handleSingleUpload(e.target.files))
        }
      />
      <input
        ref={folderRef}
        type="file"
        className="hidden"
        multiple
        // @ts-expect-error webkitdirectory is non-standard but widely supported
        webkitdirectory=""
        onChange={(e) => void handleFolderUpload(e.target.files)}
      />
    </div>
  );
}
