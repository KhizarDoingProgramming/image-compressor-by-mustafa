import { filterValidFiles } from "@/lib/file-validation";
import { createZipBundle, processSingleImage } from "@/lib/image-compression";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type {
  BatchProcessingItem,
  CompressedImage,
  CompressionSettings,
} from "../types/image-compressor";

export const defaultCompressionSettings: CompressionSettings = {
  mode: "smart",
  quality: 75,
  outputFormat: "original",
  maxWidth: undefined,
  maxHeight: undefined,
};

export const useImageCompression = () => {
  const [settings, setSettings] = useState<CompressionSettings>(defaultCompressionSettings);
  const [queue, setQueue] = useState<BatchProcessingItem[]>([]);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [overallProgress, setOverallProgress] = useState<number>(0);

  // Keep a reference of created blob URLs for automatic memory cleanup on unmount/reset
  const blobUrlsRef = useRef<Set<string>>(new Set());

  const registerBlobUrls = useCallback((img: CompressedImage) => {
    if (img.originalBlobUrl) blobUrlsRef.current.add(img.originalBlobUrl);
    if (img.compressedBlobUrl) blobUrlsRef.current.add(img.compressedBlobUrl);
  }, []);

  const revokeAllBlobUrls = useCallback(() => {
    blobUrlsRef.current.forEach((url) => {
      URL.revokeObjectURL(url);
    });
    blobUrlsRef.current.clear();
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      revokeAllBlobUrls();
    };
  }, [revokeAllBlobUrls]);

  // Execute processing for a specific list of items
  const runBatchProcessing = useCallback(
    async (itemsToProcess: BatchProcessingItem[], currentSettings: CompressionSettings) => {
      if (itemsToProcess.length === 0) return;

      setIsProcessing(true);
      setOverallProgress(5);

      const updatedQueue = [...itemsToProcess];
      const completedResults: CompressedImage[] = [];

      for (let i = 0; i < updatedQueue.length; i++) {
        const item = updatedQueue[i];
        
        // Mark item as processing
        item.status = "processing";
        item.progress = 20;
        setQueue([...updatedQueue]);

        try {
          const result = await processSingleImage(item.file, currentSettings, item.id);
          registerBlobUrls(result);

          item.status = "completed";
          item.progress = 100;
          item.result = result;
          completedResults.push(result);
        } catch (error) {
          console.error(`Error compressing file ${item.file.name}:`, error);
          item.status = "error";
          item.error = error instanceof Error ? error.message : "Compression failed";
        }

        const pct = Math.round(((i + 1) / updatedQueue.length) * 100);
        setOverallProgress(pct);
        setQueue([...updatedQueue]);
      }

      // Generate ZIP archive if we have completed images
      if (completedResults.length > 0) {
        try {
          const zip = await createZipBundle(completedResults);
          setZipBlob(zip);
        } catch (err) {
          console.error("Failed to build ZIP bundle:", err);
        }
      }

      setIsProcessing(false);
      const successCount = completedResults.length;
      const failCount = updatedQueue.length - successCount;

      if (successCount > 0) {
        toast.success(`Processed ${successCount} ${successCount === 1 ? "image" : "images"} successfully.`);
      }
      if (failCount > 0) {
        toast.error(`${failCount} ${failCount === 1 ? "image" : "images"} could not be processed.`);
      }
    },
    [registerBlobUrls]
  );

  // Handle uploading files into queue
  const handleImageUpload = useCallback(
    (files: FileList | File[]) => {
      const validFiles = filterValidFiles(files);
      if (validFiles.length === 0) return;

      const newItems: BatchProcessingItem[] = validFiles.map((file, idx) => ({
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        status: "pending",
        progress: 0,
      }));

      setQueue(newItems);
      runBatchProcessing(newItems, settings);
    },
    [runBatchProcessing, settings]
  );

  // Reprocess all or single with updated settings
  const reprocessQueue = useCallback(
    (newSettings?: CompressionSettings) => {
      const activeSettings = newSettings || settings;
      if (queue.length === 0) return;

      const itemsToRerun: BatchProcessingItem[] = queue.map((q) => ({
        ...q,
        status: "pending",
        progress: 0,
        result: undefined,
        error: undefined,
      }));

      setQueue(itemsToRerun);
      runBatchProcessing(itemsToRerun, activeSettings);
    },
    [queue, runBatchProcessing, settings]
  );

  // Remove a single image from queue
  const removeImage = useCallback((id: string) => {
    setQueue((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found?.result) {
        if (found.result.originalBlobUrl) {
          URL.revokeObjectURL(found.result.originalBlobUrl);
          blobUrlsRef.current.delete(found.result.originalBlobUrl);
        }
        if (found.result.compressedBlobUrl && found.result.compressedBlobUrl !== found.result.originalBlobUrl) {
          URL.revokeObjectURL(found.result.compressedBlobUrl);
          blobUrlsRef.current.delete(found.result.compressedBlobUrl);
        }
      }
      const updated = prev.filter((item) => item.id !== id);
      
      // Update ZIP bundle with remaining
      const remainingResults = updated
        .map((u) => u.result)
        .filter((r): r is CompressedImage => !!r);

      if (remainingResults.length > 0) {
        createZipBundle(remainingResults).then((z) => setZipBlob(z));
      } else {
        setZipBlob(null);
      }

      return updated;
    });
  }, []);

  // Reset entire compressor
  const resetCompression = useCallback(() => {
    revokeAllBlobUrls();
    setQueue([]);
    setZipBlob(null);
    setOverallProgress(0);
    setIsProcessing(false);
  }, [revokeAllBlobUrls]);

  // Settings updater
  const updateSettings = useCallback((newSettings: Partial<CompressionSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  // Compute aggregate metrics
  const completedImages = queue
    .map((item) => item.result)
    .filter((res): res is CompressedImage => !!res);

  const totalOriginalSize = completedImages.reduce((sum, img) => sum + img.originalImageSize, 0);
  const totalCompressedSize = completedImages.reduce((sum, img) => sum + img.compressedImageSize, 0);
  const totalSavedBytes = Math.max(0, totalOriginalSize - totalCompressedSize);
  const overallSavingsPercent = totalOriginalSize > 0 
    ? ((totalSavedBytes / totalOriginalSize) * 100).toFixed(1) 
    : "0.0";

  return {
    queue,
    completedImages,
    zipBlob,
    isProcessing,
    overallProgress,
    settings,
    totalOriginalSize,
    totalCompressedSize,
    totalSavedBytes,
    overallSavingsPercent,
    handleImageUpload,
    reprocessQueue,
    removeImage,
    resetCompression,
    updateSettings,
  };
};
