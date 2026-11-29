export type OutputFormat = "original" | "image/jpeg" | "image/png" | "image/webp";

export type CompressionMode = "smart" | "manual";

export interface CompressionSettings {
  mode: CompressionMode;
  quality: number; // 0 - 100
  outputFormat: OutputFormat; // "original" keeps same (or converted PNG->WebP if lossy needed)
  maxWidth?: number;
  maxHeight?: number;
}

export interface CompressedImage {
  id: string;
  fileName: string;
  fileType: string; // output mime type
  originalFileType: string;
  originalImageSize: number;
  compressedImageSize: number;
  compressionPercentage: string; // formatted e.g. "-45.2%" or "+0.0%"
  spaceSavedBytes: number;
  originalBlobUrl: string;
  compressedBlobUrl: string;
  originalWidth?: number;
  originalHeight?: number;
  compressedWidth?: number;
  compressedHeight?: number;
  wasOriginalRetained: boolean;
  formatConvertedFrom?: string;
  formatConvertedTo?: string;
}

export interface BatchProcessingItem {
  id: string;
  file: File;
  status: "pending" | "processing" | "completed" | "error";
  progress: number;
  result?: CompressedImage;
  error?: string;
}
