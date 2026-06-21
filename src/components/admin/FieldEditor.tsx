"use client";

import { inferFieldKind, humanizeKey, type FieldKind } from "@/lib/field-types";
import { MediaField } from "./MediaField";

interface FieldEditorProps {
  fieldKey: string;
  value: unknown;
  path: string;
  onChange: (value: unknown) => void;
}

function TextInput({
  label,
  value,
  kind,
  onChange,
}: {
  label: string;
  value: string;
  kind: FieldKind;
  onChange: (v: string) => void;
}) {
  const baseClass =
    "w-full rounded-lg border border-beige-dark bg-white px-3 py-2 text-sm focus:border-gold focus:outline-none";

  if (kind === "textarea") {
    return (
      <div className="space-y-1">
        <label className="block text-xs font-semibold tracking-wide text-grey uppercase">{label}</label>
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} className={baseClass} />
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <label className="block text-xs font-semibold tracking-wide text-grey uppercase">{label}</label>
      <input
        type={kind === "url" ? "url" : "text"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={baseClass}
      />
    </div>
  );
}

export function FieldEditor({ fieldKey, value, path, onChange }: FieldEditorProps) {
  if (typeof value === "string") {
    const kind = inferFieldKind(fieldKey, value);
    const label = humanizeKey(fieldKey);
    const targetDir = path.replace(/^\//, "").replace(/\./g, "-") || "misc";

    if (kind === "image" || kind === "video" || kind === "gallery" || kind === "folder" || kind === "qr") {
      return (
        <MediaField
          kind={kind}
          label={label}
          value={value}
          targetDir={targetDir}
          onChange={onChange}
        />
      );
    }

    return <TextInput label={label} value={value} kind={kind} onChange={onChange} />;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return (
      <div className="space-y-1">
        <label className="block text-xs font-semibold tracking-wide text-grey uppercase">
          {humanizeKey(fieldKey)}
        </label>
        <input
          type={typeof value === "number" ? "number" : "checkbox"}
          checked={typeof value === "boolean" ? value : undefined}
          value={typeof value === "number" ? value : undefined}
          onChange={(e) =>
            onChange(typeof value === "boolean" ? e.target.checked : Number(e.target.value))
          }
          className="rounded-lg border border-beige-dark bg-white px-3 py-2 text-sm"
        />
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <ArrayEditor
        label={humanizeKey(fieldKey)}
        items={value}
        path={`${path}.${fieldKey}`}
        onChange={onChange}
      />
    );
  }

  if (value && typeof value === "object") {
    return (
      <ObjectEditor
        label={humanizeKey(fieldKey)}
        data={value as Record<string, unknown>}
        path={`${path}.${fieldKey}`}
        onChange={onChange}
      />
    );
  }

  return null;
}

function ObjectEditor({
  label,
  data,
  path,
  onChange,
}: {
  label: string;
  data: Record<string, unknown>;
  path: string;
  onChange: (value: unknown) => void;
}) {
  return (
    <fieldset className="rounded-xl border border-beige-dark bg-beige/20 p-4">
      <legend className="px-2 font-serif text-base font-semibold text-foreground">{label}</legend>
      <div className="mt-3 space-y-4">
        {Object.entries(data).map(([key, val]) => (
          <FieldEditor
            key={key}
            fieldKey={key}
            value={val}
            path={path}
            onChange={(next) => onChange({ ...data, [key]: next })}
          />
        ))}
      </div>
    </fieldset>
  );
}

function ArrayEditor({
  label,
  items,
  path,
  onChange,
}: {
  label: string;
  items: unknown[];
  path: string;
  onChange: (value: unknown) => void;
}) {
  const isStringList = items.every((item) => typeof item === "string");

  if (isStringList) {
    return (
      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-wide text-grey uppercase">{label}</p>
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              value={String(item)}
              onChange={(e) => {
                const next = [...items];
                next[index] = e.target.value;
                onChange(next);
              }}
              className="flex-1 rounded-lg border border-beige-dark bg-white px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              className="rounded-lg px-2 text-xs text-grey hover:bg-beige"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="text-xs font-medium text-gold hover:underline"
        >
          + Add item
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="font-serif text-base font-semibold">{label}</p>
      {items.map((item, index) => (
        <div key={index} className="rounded-xl border border-beige-dark bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-grey uppercase">
              {typeof item === "object" && item && "id" in item
                ? String((item as { id: string }).id)
                : `Item ${index + 1}`}
            </span>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              className="text-xs text-grey hover:text-red-600"
            >
              Remove
            </button>
          </div>
          {typeof item === "object" && item !== null && !Array.isArray(item) ? (
            <ObjectEditor
              label=""
              data={item as Record<string, unknown>}
              path={`${path}[${index}]`}
              onChange={(next) => {
                const copy = [...items];
                copy[index] = next;
                onChange(copy);
              }}
            />
          ) : (
            <FieldEditor
              fieldKey={`${index}`}
              value={item}
              path={`${path}[${index}]`}
              onChange={(next) => {
                const copy = [...items];
                copy[index] = next;
                onChange(copy);
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export { ObjectEditor, ArrayEditor };
