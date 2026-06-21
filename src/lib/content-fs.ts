import fs from "fs";
import path from "path";
import { CONTENT_FILES, type ContentFileName } from "./content-files";

export { CONTENT_FILES, type ContentFileName, isContentFileName } from "./content-files";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function readContentFile<T = unknown>(name: ContentFileName): T {
  const filePath = path.join(CONTENT_DIR, `${name}.json`);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

export function writeContentFile(name: ContentFileName, data: unknown): void {
  const filePath = path.join(CONTENT_DIR, `${name}.json`);
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
}

export function readAllContent(): Record<ContentFileName, unknown> {
  return Object.fromEntries(
    CONTENT_FILES.map((name) => [name, readContentFile(name)])
  ) as Record<ContentFileName, unknown>;
}
