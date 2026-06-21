"use client";

import { QRCodeSVG } from "qrcode.react";

interface QRPlaceholderProps {
  value: string;
  label?: string;
  size?: number;
}

export function QRPlaceholder({ value, label = "QR Code", size = 96 }: QRPlaceholderProps) {
  const isPlaceholder = value.startsWith("[");

  if (isPlaceholder) {
    return (
      <div
        className="placeholder-border flex flex-col items-center justify-center rounded-lg p-3 text-center"
        style={{ width: size + 24, minHeight: size + 24 }}
      >
        <svg className="mb-1 h-8 w-8 text-gold/50" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v3h-3v-3zm-4 0h3v3h-3v-3zm4 4h3v3h-3v-3zm-4 0h3v3h-3v-3zm4 4h3v3h-3v-3z" />
        </svg>
        <p className="text-[10px] font-medium text-gold/80">{value}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <QRCodeSVG value={value} size={size} bgColor="#FFFFFF" fgColor="#1A1A1A" level="M" />
      {label && <p className="text-[10px] text-grey">{label}</p>}
    </div>
  );
}
