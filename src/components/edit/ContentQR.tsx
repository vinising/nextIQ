"use client";

import { QRCodeSVG } from "qrcode.react";
import { useEditOptional } from "./EditProvider";
import { isPlaceholder } from "@/lib/media";
import { ContentField } from "./ContentField";

interface ContentQRProps {
  value: string;
  path?: string;
  label?: string;
  size?: number;
}

export function ContentQR({ value, path, label = "QR Code", size = 96 }: ContentQRProps) {
  const edit = useEditOptional();
  const liveValue = edit && path ? edit.getString(path) : value;
  const isUnset = isPlaceholder(liveValue);

  if (isUnset && edit && path) {
    return (
      <div data-editable className="shrink-0">
        <ContentField label={label} value={liveValue} path={path} className="max-w-[140px]" />
      </div>
    );
  }

  if (isUnset) {
    return (
      <div
        className="placeholder-border flex flex-col items-center justify-center rounded-lg p-3 text-center"
        style={{ width: size + 24, minHeight: size + 24 }}
      >
        <p className="text-[10px] font-medium text-gold/80">{liveValue}</p>
      </div>
    );
  }

  if (edit && path && !liveValue.startsWith("http") && !liveValue.startsWith("/")) {
    return <ContentField label={label} value={liveValue} path={path} />;
  }

  return (
    <div className={edit && path ? "group relative shrink-0" : "shrink-0"} data-editable={!!edit}>
      <div className="flex flex-col items-center gap-1">
        <QRCodeSVG value={liveValue} size={size} bgColor="#FFFFFF" fgColor="#1A1A1A" level="M" />
        {label && <p className="text-[10px] text-grey">{label}</p>}
      </div>
      {edit && path && (
        <div className="mt-1 opacity-0 transition-opacity group-hover:opacity-100">
          <input
            type="text"
            value={liveValue}
            onChange={(e) => edit.set(path, e.target.value)}
            className="w-full rounded border border-gold/40 px-1 py-0.5 text-[10px]"
            placeholder="QR URL"
          />
        </div>
      )}
    </div>
  );
}
