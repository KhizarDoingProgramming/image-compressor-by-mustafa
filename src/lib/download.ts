import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";
import { toast } from "sonner";
import { isTauri } from "./platform";

/**
 * Downloads a ZIP blob either using Tauri native save dialog or browser download link.
 */
export const downloadZip = async (zipFile: Blob | null, filename = "compressed-images.zip") => {
  if (!zipFile) {
    toast.error("No ZIP archive available to download.");
    return;
  }

  try {
    if (isTauri()) {
      const filePath = await save({
        defaultPath: filename,
        filters: [{ name: "ZIP Archive", extensions: ["zip"] }],
      });

      if (filePath) {
        const arrayBuffer = await zipFile.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        await writeFile(filePath, uint8Array);
        toast.success("ZIP archive saved successfully!");
      } else {
        toast.info("Download canceled.");
      }
    } else {
      const downloadUrl = URL.createObjectURL(zipFile);
      const downloadLink = document.createElement("a");
      downloadLink.href = downloadUrl;
      downloadLink.download = filename;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      
      // Cleanup object URL
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 5000);
      toast.success("ZIP archive downloaded!");
    }
  } catch (err) {
    console.error("ZIP download failed:", err);
    toast.error("Failed to download ZIP file.");
  }
};

/**
 * Downloads a single compressed image blob url.
 */
export const downloadSingleImage = async (blobUrl: string, fileName: string) => {
  try {
    if (isTauri()) {
      const dotIndex = fileName.lastIndexOf(".");
      const extension = dotIndex !== -1 ? fileName.slice(dotIndex + 1) : "jpg";

      const filePath = await save({
        defaultPath: fileName,
        filters: [{ name: "Images", extensions: [extension] }],
      });

      if (filePath) {
        const response = await fetch(blobUrl);
        const blob = await response.blob();
        const arrayBuffer = await blob.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        await writeFile(filePath, uint8Array);
        toast.success("Image saved successfully!");
      } else {
        toast.info("Download canceled.");
      }
    } else {
      const downloadLink = document.createElement("a");
      downloadLink.href = blobUrl;
      downloadLink.download = fileName;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      toast.success(`Downloaded ${fileName}`);
    }
  } catch (err) {
    console.error("Single image download failed:", err);
    toast.error("Failed to download image.");
  }
};
