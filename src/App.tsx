import { useEffect, useRef } from "react";
import ActionButtons from "./components/action-buttons";
import CompressedImagesGrid from "./components/compressed-images-grid";
import CompressionSettingsBar from "./components/compression-settings-bar";
import DropZone from "./components/drop-zone";
import Footer from "./components/footer";
import Header from "./components/header";
import Intro from "./components/intro";
import LoadingSpinner from "./components/loading-spinner";
import { ThemeProvider } from "./components/theme-provider";
import { Toaster } from "./components/ui/sonner";
import { useImageCompression } from "./hooks/useImageCompression";

export function App() {
  const {
    queue,
    completedImages,
    zipBlob,
    isProcessing,
    overallProgress,
    settings,
    totalSavedBytes,
    overallSavingsPercent,
    handleImageUpload,
    reprocessQueue,
    removeImage,
    resetCompression,
    updateSettings,
  } = useImageCompression();

  const resultsSectionRef = useRef<HTMLDivElement>(null);
  const prevQueueLengthRef = useRef<number>(0);

  // Smooth scroll trigger when user initiates a new batch upload
  useEffect(() => {
    // Only scroll when transitioning from empty queue to active queue
    if (prevQueueLengthRef.current === 0 && queue.length > 0) {
      if (resultsSectionRef.current) {
        const headerOffset = 80;
        const elementPosition = resultsSectionRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: "smooth",
        });
      }
    }
    prevQueueLengthRef.current = queue.length;
  }, [queue.length]);

  return (
    <ThemeProvider defaultTheme="system" storageKey="image-compressor-theme">
      {/* Subtle organic texture */}
      <div className="grain-overlay" aria-hidden="true" />

      <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
        <Header />

        <main className="container mx-auto flex-1 px-4 py-4 sm:px-6">
          <Intro />

          {/* Compression Configuration Bar */}
          <CompressionSettingsBar
            settings={settings}
            onSettingsChange={updateSettings}
            onApplyReprocess={() => reprocessQueue()}
            hasQueue={queue.length > 0}
          />

          {/* Drag & Drop Upload Zone */}
          <DropZone
            onFilesSelected={handleImageUpload}
            isProcessing={isProcessing}
          />

          {/* In-Flight Batch Progress Bar */}
          {isProcessing && (
            <div className="my-6">
              <LoadingSpinner compressProgress={overallProgress} />
            </div>
          )}

          {/* Results Grid Anchor for Auto-Scroll */}
          <div ref={resultsSectionRef}>
            <CompressedImagesGrid
              queue={queue}
              onRemove={removeImage}
            />

            {/* Batch ZIP Actions */}
            <ActionButtons
              zipFile={zipBlob}
              onReset={resetCompression}
              completedCount={completedImages.length}
              totalSavedBytes={totalSavedBytes}
              overallSavingsPercent={overallSavingsPercent}
            />
          </div>
        </main>

        <Footer />
        <Toaster richColors position="top-right" />
      </div>
    </ThemeProvider>
  );
}

export default App;
