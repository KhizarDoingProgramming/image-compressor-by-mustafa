import React from "react";
import { downloadSingleImage } from "@/lib/download";
import type { BatchProcessingItem } from "../types/image-compressor";
import ImagePreviewCard from "./image-preview-card";
import { Loader2, AlertCircle } from "lucide-react";

interface CompressedImagesGridProps {
  queue: BatchProcessingItem[];
  onRemove: (id: string) => void;
}

export const CompressedImagesGrid: React.FC<CompressedImagesGridProps> = ({
  queue,
  onRemove,
}) => {
  if (queue.length === 0) return null;

  return (
    <div className="mx-auto mt-6 w-full max-w-3xl">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {queue.map((item) => {
          if (item.status === "processing" || item.status === "pending") {
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-dashed border-border bg-card/60 p-4"
              >
                <Loader2 className="size-5 animate-spin text-accent shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-foreground">
                    {item.file.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Optimizing image...
                  </p>
                </div>
              </div>
            );
          }

          if (item.status === "error") {
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
              >
                <AlertCircle className="size-5 text-destructive shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-foreground">
                    {item.file.name}
                  </p>
                  <p className="text-[10px] text-destructive mt-0.5">
                    {item.error || "Failed to process"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="text-xs text-muted-foreground hover:underline ml-auto"
                >
                  Dismiss
                </button>
              </div>
            );
          }

          if (item.result) {
            return (
              <ImagePreviewCard
                key={item.id}
                image={item.result}
                onDownload={downloadSingleImage}
                onRemove={onRemove}
              />
            );
          }

          return null;
        })}
      </div>
    </div>
  );
};

export default CompressedImagesGrid;
