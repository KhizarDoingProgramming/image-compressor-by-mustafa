import { filterValidFiles } from "@/lib/file-validation";
import { useState } from "react";

export const useDragAndDrop = (onFilesDropped: (files: File[]) => void) => {
  const [isDragActive, setIsDragActive] = useState<boolean>(false);

  const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragActive) setIsDragActive(true);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();

    // Only deactivate if leaving target boundary
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer && e.dataTransfer.files) {
      const validFiles = filterValidFiles(e.dataTransfer.files);
      if (validFiles.length > 0) {
        onFilesDropped(validFiles);
      }
    }
  };

  return {
    isDragActive,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
  };
};
