import { filterValidFiles } from "@/lib/file-validation";
import { UploadCloud } from "lucide-react";
import React, { useRef } from "react";
import { useDragAndDrop } from "../hooks/useDragAndDrop";

interface DropZoneProps {
  onFilesSelected: (files: File[]) => void;
  isProcessing: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFilesSelected, isProcessing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    isDragActive,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
  } = useDragAndDrop(onFilesSelected);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files) {
      const validFiles = filterValidFiles(e.target.files);
      if (validFiles.length > 0) {
        onFilesSelected(validFiles);
      }
      e.target.value = "";
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onClick={() => !isProcessing && fileInputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fileInputRef.current?.click();
        }
      }}
      className={`group relative mx-auto flex w-full max-w-3xl flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center transition-all duration-200 cursor-pointer sm:p-12 ${
        isDragActive
          ? "border-accent bg-accent/5 scale-[1.005]"
          : "border-border bg-card/60 hover:border-foreground/30 hover:bg-secondary/20 shadow-2xs"
      } ${isProcessing ? "pointer-events-none opacity-60" : ""}`}
    >
      <input
        ref={fileInputRef}
        multiple
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleInputChange}
        className="sr-only"
        aria-label="Upload image files"
      />

      {/* Upload icon circle */}
      <div className="flex size-12 items-center justify-center rounded-full border border-border/80 bg-secondary/80 text-foreground transition-transform duration-200 group-hover:scale-105">
        <UploadCloud className="size-6 text-accent" />
      </div>

      <div className="mt-4 space-y-1">
        <h3 className="text-base font-medium tracking-tight text-foreground sm:text-lg">
          {isDragActive ? "Drop images to optimize" : "Drop images here or click to browse"}
        </h3>
        <p className="text-xs text-muted-foreground">
          Batch uploads supported &bull; Works with <span className="font-mono text-foreground">JPG, PNG, WEBP</span>
        </p>
      </div>
    </div>
  );
};

export default DropZone;
