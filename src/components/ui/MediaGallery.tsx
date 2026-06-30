"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { isVideoPath } from "@/lib/media";

type Aspect = "video" | "square" | "wide";

interface MediaGalleryProps {
  images: string[];
  alt: string;
  aspect?: Aspect;
  className?: string;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

function aspectClass(aspect: Aspect): string {
  if (aspect === "video") return "aspect-video";
  if (aspect === "square") return "aspect-square";
  return "aspect-[16/10]";
}

export function MediaGallery({
  images,
  alt,
  aspect = "wide",
  className = "",
  activeIndex: controlledIndex,
  onIndexChange,
}: MediaGalleryProps) {
  const reduceMotion = useReducedMotion();
  const [internalIndex, setInternalIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const index = controlledIndex ?? internalIndex;
  const setIndex = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(images.length - 1, next));
      if (onIndexChange) onIndexChange(clamped);
      else setInternalIndex(clamped);
    },
    [images.length, onIndexChange]
  );

  useEffect(() => {
    if (controlledIndex !== undefined && controlledIndex >= images.length) {
      setIndex(Math.max(0, images.length - 1));
    }
  }, [controlledIndex, images.length, setIndex]);

  const goPrev = useCallback(() => setIndex(index - 1), [index, setIndex]);
  const goNext = useCallback(() => setIndex(index + 1), [index, setIndex]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || images.length <= 1) return;

    function onKeyDown(e: KeyboardEvent) {
      if (!el?.contains(document.activeElement) && document.activeElement !== el) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, images.length]);

  if (images.length === 0) return null;

  if (images.length === 1) {
    return (
      <div className={`relative overflow-hidden rounded-xl ${aspectClass(aspect)} ${className}`}>
        <Image
          src={images[0]}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 50vw"
        />
      </div>
    );
  }

  const transitionClass = reduceMotion ? "" : "transition-transform duration-300 ease-out";

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
      className={`group/gallery relative overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-gold ${aspectClass(aspect)} ${className}`}
      onPointerDown={(e) => {
        pointerStart.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (pointerStart.current === null) return;
        const delta = e.clientX - pointerStart.current;
        pointerStart.current = null;
        if (Math.abs(delta) < 40) return;
        if (delta < 0) goNext();
        else goPrev();
      }}
    >
      <div
        className={`flex h-full ${transitionClass}`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src) => (
          <div key={src} className="relative h-full w-full shrink-0">
            {isVideoPath(src) ? (
              <video
                src={src}
                controls
                className="h-full w-full object-cover"
              />
            ) : (
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw"
                draggable={false}
              />
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={goPrev}
        disabled={index === 0}
        aria-label="Previous photo"
        className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-foreground shadow opacity-100 md:opacity-0 md:group-hover/gallery:opacity-100 disabled:opacity-30"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={goNext}
        disabled={index === images.length - 1}
        aria-label="Next photo"
        className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-foreground shadow opacity-100 md:opacity-0 md:group-hover/gallery:opacity-100 disabled:opacity-30"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <span className="absolute top-3 right-3 z-10 rounded-full bg-foreground/75 px-2 py-0.5 text-[10px] font-semibold text-white">
        {index + 1} / {images.length}
      </span>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Go to photo ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-4 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
