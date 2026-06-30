interface PlaceholderFieldProps {
  label: string;
  value: string;
  href?: string;
  className?: string;
}

export function PlaceholderField({ label, value, href, className = "" }: PlaceholderFieldProps) {
  const isPlaceholder = value.startsWith("[");
  const content = !isPlaceholder && href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-foreground hover:text-gold hover:underline"
    >
      {value}
    </a>
  ) : (
    value
  );

  return (
    <div className={className}>
      <p className="text-[10px] font-semibold tracking-wider text-grey uppercase">
        {label}
      </p>
      <p
        className={`mt-0.5 text-sm ${
          isPlaceholder ? "italic text-gold/80" : "text-foreground"
        }`}
      >
        {content}
      </p>
    </div>
  );
}

interface MediaPlaceholderProps {
  label: string;
  aspect?: "video" | "square" | "wide";
  className?: string;
}

export function MediaPlaceholder({
  label,
  aspect = "wide",
  className = "",
}: MediaPlaceholderProps) {
  const aspectClass =
    aspect === "video"
      ? "aspect-video"
      : aspect === "square"
        ? "aspect-square"
        : "aspect-[16/10]";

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
