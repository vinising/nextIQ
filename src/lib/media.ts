/** Returns true when a content value is still an unfilled placeholder. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith("[");
}

/** Public URL for a stored media path (e.g. /uploads/portfolio/res-1/photo.jpg). */
export function getMediaUrl(value: string): string | null {
  if (!value || isPlaceholder(value)) return null;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  if (value.startsWith("/")) return value;
  return `/${value.replace(/^\/+/, "")}`;
}

export function isImagePath(value: string): boolean {
  if (!value) return false;
  const p = value.split("?")[0];
  return /\.(jpe?g|png|gif|webp|avif|svg)$/i.test(p);
}

export function isVideoPath(value: string): boolean {
  if (!value) return false;
  const p = value.split("?")[0];
  return /\.(mp4|webm|mov|m4v)$/i.test(p);
}

/** True when value is an upload directory path (not a single file). */
export function isUploadDirectory(value: string): boolean {
  if (!value || isPlaceholder(value)) return false;
  const p = value.split("?")[0];
  if (p.endsWith("/")) return true;
  if (p.startsWith("/uploads/") && !isImagePath(p) && !isVideoPath(p)) return true;
  return false;
}

/** Extract server targetDir from an existing upload path for append uploads. */
export function uploadTargetDirFromPath(value: string): string | null {
  const url = getMediaUrl(value);
  if (!url?.startsWith("/uploads/")) return null;
  const relative = url.replace(/^\/uploads\//, "").replace(/\/$/, "");
  return relative || null;
}
