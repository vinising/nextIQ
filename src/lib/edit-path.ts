/** Get/set nested values using paths like `site.directors[0].bio` */
export function getAtPath(obj: unknown, path: string): unknown {
  const parts = tokenizePath(path);
  let current: unknown = obj;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

export function setAtPath(obj: unknown, path: string, value: unknown): unknown {
  const parts = tokenizePath(path);
  if (parts.length === 0) return value;

  const clone = structuredClone(obj);
  let current: Record<string, unknown> = clone as Record<string, unknown>;

  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    const next = current[key];
    if (next == null || typeof next !== "object") {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }

  current[parts[parts.length - 1]] = value;
  return clone;
}

function tokenizePath(path: string): string[] {
  const tokens: string[] = [];
  const re = /[^.[\]]+|\[(\d+)\]/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(path)) !== null) {
    tokens.push(match[1] ?? match[0]);
  }
  return tokens;
}

export function contentFileFromPath(path: string): string {
  return path.split(".")[0].split("[")[0];
}
