"use client";

import { useEdit } from "./EditProvider";

export function EditToolbar() {
  const { dirtyFiles, saveAll, saving, message, error } = useEdit();

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    window.location.href = "/";
  }

  return (
    <div className="sticky top-0 z-[100] border-b border-gold/30 bg-gold/95 text-white shadow-md backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold tracking-widest uppercase">Edit mode</span>
          {dirtyFiles.size > 0 && (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
              {dirtyFiles.size} unsaved file{dirtyFiles.size > 1 ? "s" : ""}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {message && <span className="text-xs text-white/90">{message}</span>}
          {error && <span className="text-xs text-red-200">{error}</span>}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/40 px-3 py-1 text-xs font-medium hover:bg-white/10"
          >
            Preview live ↗
          </a>
          <button
            type="button"
            onClick={() => void saveAll()}
            disabled={saving || dirtyFiles.size === 0}
            className="rounded-full bg-white px-4 py-1 text-xs font-semibold text-gold hover:bg-beige disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save all"}
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="text-xs text-white/80 hover:text-white"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
