"use client";

import { useEditOptional } from "./EditProvider";
import { inferFieldKind } from "@/lib/field-types";
import { isPlaceholder } from "@/lib/media";

interface ContentFieldProps {
  label: string;
  value: string;
  path?: string;
  className?: string;
  displayClassName?: string;
  multiline?: boolean;
}

export function ContentField({
  label,
  value,
  path,
  className = "",
  displayClassName = "",
  multiline,
}: ContentFieldProps) {
  const edit = useEditOptional();
  const liveValue = edit && path ? edit.getString(path) : value;
  const isUnset = isPlaceholder(liveValue);
  const useTextarea =
    multiline ?? (path ? inferFieldKind(path.split(".").pop() ?? "", liveValue) === "textarea" : false);

  if (!edit || !path) {
    return (
      <div className={className}>
        <p className="text-[10px] font-semibold tracking-wider text-grey uppercase">{label}</p>
        <p
          className={`mt-0.5 text-sm ${isUnset ? "italic text-gold/80" : `text-foreground ${displayClassName}`}`}
        >
          {liveValue}
        </p>
      </div>
    );
  }

  const inputClass =
    "mt-0.5 w-full rounded-md border border-gold/40 bg-white/90 px-2 py-1 text-sm shadow-sm ring-2 ring-gold/20 focus:border-gold focus:ring-gold/40 focus:outline-none";

  return (
    <div className={`group ${className}`} data-editable>
      <p className="text-[10px] font-semibold tracking-wider text-grey uppercase">
        {label}
        <span className="ml-1 normal-case text-gold/70">· click to edit</span>
      </p>
      {useTextarea ? (
        <textarea
          value={liveValue}
          onChange={(e) => edit.set(path, e.target.value)}
          rows={3}
          className={`${inputClass} ${isUnset ? "italic text-gold/80" : displayClassName}`}
        />
      ) : (
        <input
          type="text"
          value={liveValue}
          onChange={(e) => edit.set(path, e.target.value)}
          className={`${inputClass} ${isUnset ? "italic text-gold/80" : displayClassName}`}
        />
      )}
    </div>
  );
}

interface ContentInlineProps {
  value: string;
  path?: string;
  className?: string;
  as?: "span" | "p" | "h2";
}

export function ContentInline({ value, path, className = "", as = "span" }: ContentInlineProps) {
  const edit = useEditOptional();
  const liveValue = edit && path ? edit.getString(path) : value;
  const Tag = as;

  if (!edit || !path) {
    return <Tag className={className}>{liveValue}</Tag>;
  }

  return (
    <Tag className={className} data-editable>
      <input
        type="text"
        value={liveValue}
        onChange={(e) => edit.set(path, e.target.value)}
        className="w-full rounded-md border border-transparent bg-transparent px-1 py-0.5 ring-2 ring-transparent hover:border-gold/30 hover:bg-white/80 hover:ring-gold/25 focus:border-gold/50 focus:bg-white focus:ring-gold/40 focus:outline-none"
      />
    </Tag>
  );
}
