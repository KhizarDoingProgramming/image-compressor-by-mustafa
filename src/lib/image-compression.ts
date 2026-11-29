import Compressor from "compressorjs";
import JSZip from "jszip";
import type { CompressedImage, CompressionSettings } from "../types/image-compressor";

/**
 * Extract image dimensions using browser Image
 */
export const getImageDimensions = (url: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      resolve({ width: 0, height: 0 });
    };
    img.src = url;
  });
};

/**
 * Determine smart compression parameters based on image size and format
 */
export const calculateSmartSettings = (file: File): { quality: number; targetMime: string } => {
  const sizeMb = file.size / (1024 * 1024);
  const isPng = file.type === "image/png";

  let quality = 0.75;
  if (sizeMb > 5) {
    quality = 0.65;
  } else if (sizeMb > 2) {
    quality = 0.72;
  } else if (sizeMb > 0.8) {
    quality = 0.8;
  } else {
    quality = 0.85;
  }

  // PNG is lossless; to achieve compression in canvas without heavy native WASM,
  // converting to high-efficiency WebP is standard best practice.
  const targetMime = isPng ? "image/webp" : file.type || "image/jpeg";
  return { quality, targetMime };
};

/**
 * Single image compression via Compressor.js returning a native Blob
 */
export const compressSingleFile = (
  file: File,
  settings: CompressionSettings
): Promise<{ blob: Blob; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    let effectiveQuality = settings.quality / 100;
    let targetMimeType: string = "auto";

    if (settings.mode === "smart") {
      const smart = calculateSmartSettings(file);
      effectiveQuality = smart.quality;
      targetMimeType = smart.targetMime;
    } else {
      if (settings.outputFormat === "original") {
        targetMimeType = file.type === "image/png" ? "image/webp" : "auto";
      } else {
        targetMimeType = settings.outputFormat;
      }
    }

    new Compressor(file, {
      quality: effectiveQuality,
      mimeType: targetMimeType,
      maxWidth: settings.maxWidth && settings.maxWidth > 0 ? settings.maxWidth : undefined,
      maxHeight: settings.maxHeight && settings.maxHeight > 0 ? settings.maxHeight : undefined,
      minWidth: 0,
      minHeight: 0,
      convertSize: Infinity, // never convert solely on size threshold
      convertTypes: [],
      success(result: Blob) {
        resolve({ blob: result, mimeType: result.type || targetMimeType });
      },
      error(err: Error) {
        reject(err);
      },
    });
  });
};

/**
 * Process a single image, create object URLs, compute geometry and savings stats
 */
export const processSingleImage = async (
  file: File,
  settings: CompressionSettings,
  id: string
): Promise<CompressedImage> => {
  const originalBlobUrl = URL.createObjectURL(file);
  const originalDims = await getImageDimensions(originalBlobUrl);

  const { blob: compressedBlob, mimeType: outputMime } = await compressSingleFile(file, settings);

  // Fallback safety check: If compression made the file larger, retain original
  const wasOriginalRetained = compressedBlob.size >= file.size;
  const finalBlob = wasOriginalRetained ? file : compressedBlob;
  const compressedBlobUrl = wasOriginalRetained
    ? originalBlobUrl
    : URL.createObjectURL(compressedBlob);

  const finalDims = wasOriginalRetained
    ? originalDims
    : await getImageDimensions(compressedBlobUrl);

  const originalSize = file.size;
  const compressedSize = finalBlob.size;
  const spaceSavedBytes = originalSize - compressedSize;
  const savingsPercent = originalSize > 0 ? (spaceSavedBytes / originalSize) * 100 : 0;

  // Determine file extensions
  const dotIndex = file.name.lastIndexOf(".");
  const baseName = dotIndex !== -1 ? file.name.slice(0, dotIndex) : file.name;
  
  let targetExt = dotIndex !== -1 ? file.name.slice(dotIndex) : ".jpg";
  if (!wasOriginalRetained) {
    if (outputMime === "image/webp") targetExt = ".webp";
    else if (outputMime === "image/jpeg" || outputMime === "image/jpg") targetExt = ".jpg";
    else if (outputMime === "image/png") targetExt = ".png";
  }

  const formattedName = `${baseName}-compressed${targetExt}`;

  let formatConvertedFrom: string | undefined;
  let formatConvertedTo: string | undefined;
  if (file.type !== outputMime && !wasOriginalRetained) {
    formatConvertedFrom = file.type.replace("image/", "").toUpperCase();
    formatConvertedTo = outputMime.replace("image/", "").toUpperCase();
  }

  return {
    id,
    fileName: formattedName,
    fileType: wasOriginalRetained ? file.type : outputMime,
    originalFileType: file.type,
    originalImageSize: originalSize,
    compressedImageSize: compressedSize,
    compressionPercentage: savingsPercent > 0 
      ? `-${savingsPercent.toFixed(1)}%` 
      : `0.0%`,
    spaceSavedBytes: Math.max(0, spaceSavedBytes),
    originalBlobUrl,
    compressedBlobUrl,
    originalWidth: originalDims.width,
    originalHeight: originalDims.height,
    compressedWidth: finalDims.width,
    compressedHeight: finalDims.height,
    wasOriginalRetained,
    formatConvertedFrom,
    formatConvertedTo,
  };
};

/**
 * Generate a ZIP file from an array of compressed image results
 */
export const createZipBundle = async (
  images: CompressedImage[],
  onProgress?: (progress: number) => void
): Promise<Blob> => {
  const zip = new JSZip();
  const folder = zip.folder("compressed_images");

  for (let i = 0; i < images.length; i++) {
    const item = images[i];
    const response = await fetch(item.compressedBlobUrl);
    const blob = await response.blob();
    folder?.file(item.fileName, blob);
    if (onProgress) {
      onProgress(Math.round(((i + 1) / images.length) * 100));
    }
  }

  return await zip.generateAsync({ type: "blob" });
};
