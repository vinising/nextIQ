"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  getMediaUrl,
  isImagePath,
  isPlaceholder,
  isUploadDirectory,
  isVideoPath,
} from "@/lib/media";
import { MediaGallery } from "./MediaGallery";

interface ResolvedMediaProps {
  value: string;
  label: string;
  aspect?: "video" | "square" | "wide" | "portrait";
  className?: string;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

export function ResolvedMedia({
  value,
  label,
  aspect = "wide",
  className = "",
  activeIndex,
  onIndexChange,
}: ResolvedMediaProps) {
  const [folderImages, setFolderImages] = useState<string[]>([]);
  const url = getMediaUrl(value);

  useEffect(() => {
    if (!url || isPlaceholder(value) || isImagePath(value) || isVideoPath(value)) {
      setFolderImages([]);
      return;
    }

    if (!isUploadDirectory(value)) {
      setFolderImages([]);
      return;
    }

    const folderPath = url.endsWith("/") ? url : `${url}/`;
    fetch(`/api/media/list?path=${encodeURIComponent(folderPath)}`)
      .then((res) => res.json())
      .then((data: { files?: string[] }) => setFolderImages(data.files ?? []))
      .catch(() => setFolderImages([]));
  }, [url, value]);

  const aspectClass =
    aspect === "video"
      ? "aspect-video"
      : aspect === "square"
        ? "aspect-square"
        : aspect === "portrait"
          ? "aspect-[4/5]"
          : "aspect-[16/10]";

  if (!url || isPlaceholder(value)) {
    return (
      <div
        className={`placeholder-border flex ${aspectClass} items-center justify-center rounded-xl p-4 text-center ${className}`}
      >
        <div>
          <svg
            className="mx-auto mb-2 h-8 w-8 text-gold/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-xs font-medium text-gold/80">{label}</p>
        </div>
      </div>
    );
  }

  if (isVideoPath(value)) {
    return (
      <div className={`overflow-hidden rounded-xl bg-black ${aspectClass} ${className}`}>
        <video src={url} controls className="h-full w-full object-cover" />
      </div>
    );
  }

  if (isImagePath(value)) {
    return (
      <div className={`relative overflow-hidden rounded-xl ${aspectClass} ${className}`}>
        <Image src={url} alt={label} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
      </div>
    );
  }

  if (folderImages.length > 0) {
    return (
      <MediaGallery
        images={folderImages}
        alt={label}
        aspect={aspect}
        className={className}
        activeIndex={activeIndex}
        onIndexChange={onIndexChange}
      />
    );
  }

  return (
    <div
      className={`placeholder-border flex ${aspectClass} items-center justify-center rounded-xl p-4 text-center ${className}`}
    >
      <p className="text-xs text-grey">No photos yet — add images in edit mode</p>
    </div>
  );
}
