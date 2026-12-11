"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export interface PreviewImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ImagePreviewModalProps {
  images: PreviewImageItem[];
  initialIndex?: number;
  open: boolean;
  onClose: () => void;
}

export function ImagePreviewModal({
  images,
  initialIndex = 0,
  open,
  onClose,
}: ImagePreviewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setCurrentIndex(initialIndex);
    }
  }, [initialIndex, open]);

  const hasMultiple = images.length > 1;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (hasMultiple && e.key === "ArrowLeft") {
        handlePrev();
      } else if (hasMultiple && e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, hasMultiple, handlePrev, handleNext]);

  if (!open || !mounted || images.length === 0) return null;

  const current = images[currentIndex] ?? images[0];

  return createPortal(
    <div
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-zinc-950/90 p-3 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || "Image preview"}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-2 flex w-full items-center justify-between text-zinc-200 sm:mb-3">
          <span className="text-xs font-medium text-zinc-400">
            {hasMultiple ? `${currentIndex + 1} / ${images.length}` : ""}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white transition-colors hover:border-accent hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:w-10"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image stage */}
        <div className="relative flex h-[56dvh] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-zinc-900/60 sm:h-[74dvh] sm:rounded-2xl">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            className="object-contain p-1.5 sm:p-4"
            sizes="95vw"
            priority
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/75 text-white transition-colors hover:border-accent hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-zinc-950/75 text-white transition-colors hover:border-accent hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Mobile Controls */}
        {(current.caption || current.alt) && (
          <p className="mt-2.5 max-w-2xl px-2 text-center text-xs text-zinc-300 sm:mt-3 sm:text-sm">
            {current.caption ?? current.alt}
          </p>
        )}

        {hasMultiple && (
          <div className="mt-3 flex items-center justify-center gap-4 sm:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-medium text-zinc-400">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
