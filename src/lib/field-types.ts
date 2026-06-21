export type FieldKind =
  | "text"
  | "textarea"
  | "url"
  | "image"
  | "video"
  | "gallery"
  | "folder"
  | "qr";

const GALLERY_KEYS = new Set(["photoFolder"]);
const FOLDER_KEYS = new Set(["videoFolder"]);
const IMAGE_KEYS = new Set([
  "thumbnail",
  "beforeImage",
  "afterImage",
  "aboutImage",
  "photo",
  "qrCode",
]);
const URL_HINTS = ["link", "url", "maps", "instagram", "facebook", "linkedin", "youtube", "website", "email"];

export function inferFieldKind(key: string, value: unknown): FieldKind {
  if (typeof value !== "string") return "text";

  if (GALLERY_KEYS.has(key)) return "gallery";
  if (FOLDER_KEYS.has(key) || (/FOLDER/i.test(value) && !GALLERY_KEYS.has(key))) return "folder";
  if (IMAGE_KEYS.has(key) || /UPLOAD.*PHOTO|THUMBNAIL|QR CODE|ABOUT SECTION/i.test(value)) {
    if (key === "qrCode") return "qr";
    return "image";
  }
  if (key === "qrCode") return "qr";
  if (/LINK|URL|MAPS|instagram|facebook|linkedin|youtube|website|email/i.test(key)) {
    return "url";
  }
  if (URL_HINTS.some((hint) => key.toLowerCase().includes(hint))) return "url";
  if (value.length > 80 || key === "quote" || key === "bio" || key === "description") {
    return "textarea";
  }
  return "text";
}

export function humanizeKey(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}
