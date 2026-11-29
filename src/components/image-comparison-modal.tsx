import React, { useState } from "react";
import { X } from "lucide-react";
import type { CompressedImage } from "../types/image-compressor";
import { formatBytes } from "@/lib/utils";

interface ImageComparisonModalProps {
  image: CompressedImage;
  isOpen: boolean;
  onClose: () => void;
}

export const ImageComparisonModal: React.FC<ImageComparisonModalProps> = ({
  image,
  isOpen,
  onClose,
}) => {
  const [sliderPos, setSliderPos] = useState<number>(50);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl border border-border bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h3 className="text-base font-semibold text-foreground truncate max-w-md sm:max-w-xl">
              {image.fileName}
            </h3>
            <p className="text-xs text-muted-foreground">
              Slide left and right to inspect visual fidelity
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Before / After Viewport */}
        <div className="relative mt-4 flex h-[50vh] w-full items-center justify-center overflow-hidden rounded-xl bg-black/40 select-none">
          
          {/* Compressed Image (Background) */}
          <img
            src={image.compressedBlobUrl}
            alt="Compressed Preview"
            className="absolute inset-0 h-full w-full object-contain pointer-events-none"
          />

          {/* Original Image (Clipped Overlay) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src={image.originalBlobUrl}
              alt="Original Preview"
              className="absolute inset-0 h-full w-full object-contain max-w-none"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Vertical Divider Line */}
          <div
            className="absolute top-0 bottom-0 z-20 w-0.5 bg-accent shadow-[0_0_10px_rgba(234,88,12,0.8)]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex size-7 items-center justify-center rounded-full border-2 border-white bg-accent text-[10px] text-white shadow-md">
              &harr;
            </div>
          </div>

          {/* Range Slider for Interaction */}
          <input
            type="range"
            min={0}
            max={100}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 z-30 h-full w-full opacity-0 cursor-ew-resize"
          />

          {/* Tags */}
          <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-md bg-black/70 px-2.5 py-1 text-xs font-mono font-medium text-white backdrop-blur-xs">
            Original: {formatBytes(image.originalImageSize)}
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-md bg-accent/90 px-2.5 py-1 text-xs font-mono font-medium text-white backdrop-blur-xs">
            Compressed: {formatBytes(image.compressedImageSize)} ({image.compressionPercentage})
          </div>
        </div>

        {/* Footer Metrics */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground border-t border-border pt-3">
          <div className="flex gap-4">
            <span>Dimensions: {image.compressedWidth} &times; {image.compressedHeight}px</span>
            <span>Format: {image.fileType.replace("image/", "").toUpperCase()}</span>
          </div>

          <span className="font-medium text-accent">
            Saved {formatBytes(image.spaceSavedBytes)} space ({image.compressionPercentage})
          </span>
        </div>

      </div>
    </div>
  );
};
