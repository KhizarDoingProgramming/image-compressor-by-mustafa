import React, { useState } from "react";
import { Download, SlidersHorizontal, Trash2, ArrowRight } from "lucide-react";
import type { CompressedImage } from "../types/image-compressor";
import { formatBytes } from "@/lib/utils";
import { ImageComparisonModal } from "./image-comparison-modal";

interface ImagePreviewCardProps {
  image: CompressedImage;
  onDownload: (blobUrl: string, fileName: string) => void;
  onRemove: (id: string) => void;
}

export const ImagePreviewCard: React.FC<ImagePreviewCardProps> = ({
  image,
  onDownload,
  onRemove,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="group relative flex flex-col justify-between rounded-xl border border-border/80 bg-card p-3.5 transition-all duration-200 hover:border-border hover:shadow-2xs">
        
        {/* Top: Thumbnail and basic info */}
        <div className="flex gap-3">
          
          {/* Thumbnail preview with inspect hover */}
          <div
            onClick={() => setModalOpen(true)}
            role="button"
            title="Click to compare before and after"
            className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-secondary/80 cursor-pointer"
          >
            <img
              src={image.compressedBlobUrl}
              alt={image.fileName}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <SlidersHorizontal className="size-3.5 text-white" />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-1 flex-col justify-center min-w-0">
            <div className="flex items-center justify-between gap-1">
              <p className="truncate text-xs font-medium text-foreground" title={image.fileName}>
                {image.fileName}
              </p>
              <button
                type="button"
                onClick={() => onRemove(image.id)}
                title="Remove image"
                className="text-muted-foreground hover:text-destructive transition-colors p-0.5"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>

            {/* Geometry & format tags */}
            <div className="mt-1 flex items-center gap-1.5 text-[10px] text-muted-foreground">
              {image.compressedWidth && image.compressedHeight && (
                <span className="font-mono">{image.compressedWidth}&times;{image.compressedHeight}</span>
              )}
              {image.formatConvertedTo && (
                <span className="rounded bg-accent/10 px-1 py-0.2 font-mono text-[9px] text-accent">
                  {image.formatConvertedFrom} &rarr; {image.formatConvertedTo}
                </span>
              )}
              {image.wasOriginalRetained && (
                <span className="text-[10px] text-warning" title="Original retained as compression didn't yield smaller size.">
                  Original Retained
                </span>
              )}
            </div>

            {/* Size comparison */}
            <div className="mt-1.5 flex items-center gap-1 font-mono text-[11px]">
              <span className="text-muted-foreground line-through">
                {formatBytes(image.originalImageSize)}
              </span>
              <ArrowRight className="size-2.5 text-muted-foreground" />
              <span className="font-semibold text-foreground">
                {formatBytes(image.compressedImageSize)}
              </span>
              <span className="rounded bg-success-bg px-1.5 py-0.2 text-[9px] font-bold text-success ml-auto">
                {image.compressionPercentage}
              </span>
            </div>

          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2 text-xs">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <SlidersHorizontal className="size-3" />
            Compare
          </button>

          <button
            type="button"
            onClick={() => onDownload(image.compressedBlobUrl, image.fileName)}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Download className="size-3" />
            Download
          </button>
        </div>

      </div>

      {/* Comparison Modal */}
      <ImageComparisonModal
        image={image}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};

export default ImagePreviewCard;
