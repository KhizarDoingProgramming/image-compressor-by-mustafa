import React, { useState } from "react";
import { Sliders, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import type { CompressionSettings, OutputFormat } from "../types/image-compressor";

interface CompressionSettingsBarProps {
  settings: CompressionSettings;
  onSettingsChange: (settings: Partial<CompressionSettings>) => void;
  onApplyReprocess?: () => void;
  hasQueue: boolean;
}

export const CompressionSettingsBar: React.FC<CompressionSettingsBarProps> = ({
  settings,
  onSettingsChange,
  onApplyReprocess,
  hasQueue,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="mx-auto mb-6 w-full max-w-3xl rounded-xl border border-border/80 bg-card p-4 shadow-2xs sm:p-5">
      
      {/* Top Row: Mode Switcher & Quality Indicator */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        
        {/* Toggle between Smart & Manual */}
        <div className="flex items-center gap-1 rounded-lg border border-border/80 bg-secondary/50 p-0.5 w-fit">
          <button
            type="button"
            onClick={() => onSettingsChange({ mode: "smart" })}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all ${
              settings.mode === "smart"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sparkles className="size-3 text-accent" />
            Smart Compression
          </button>
          
          <button
            type="button"
            onClick={() => onSettingsChange({ mode: "manual" })}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all ${
              settings.mode === "manual"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sliders className="size-3" />
            Manual
          </button>
        </div>

        {/* Status / Mode Explanation */}
        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
          <span className="text-muted-foreground">
            {settings.mode === "smart"
              ? "Adaptive quality tuned per file weight"
              : `Target Quality: ${settings.quality}%`}
          </span>

          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="inline-flex items-center gap-1 font-medium text-foreground hover:text-accent transition-colors"
          >
            <span>{showAdvanced ? "Basic" : "Options"}</span>
            {showAdvanced ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
          </button>
        </div>

      </div>

      {/* Manual Quality Slider */}
      {settings.mode === "manual" && (
        <div className="mt-4 border-t border-border/60 pt-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-foreground">Compression Level</span>
            <span className="font-mono text-muted-foreground">{settings.quality}%</span>
          </div>

          <input
            type="range"
            min={15}
            max={95}
            step={5}
            value={settings.quality}
            onChange={(e) =>
              onSettingsChange({
                quality: parseInt(e.target.value, 10),
              })
            }
            className="h-1.5 w-full appearance-none rounded-lg bg-secondary cursor-pointer accent-accent"
          />

          <div className="mt-1 flex justify-between text-[10px] font-mono text-muted-foreground">
            <span>Smallest file (15%)</span>
            <span>Balanced (75%)</span>
            <span>Near lossless (95%)</span>
          </div>
        </div>
      )}

      {/* Advanced Resizing & Format Selector */}
      {showAdvanced && (
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border/60 pt-3 sm:grid-cols-2 text-xs">
          
          {/* Format selection */}
          <div className="flex flex-col gap-1">
            <label className="font-medium text-foreground">
              Format conversion
            </label>
            <select
              value={settings.outputFormat}
              onChange={(e) =>
                onSettingsChange({
                  outputFormat: e.target.value as OutputFormat,
                })
              }
              className="rounded-lg border border-border bg-secondary/40 px-2.5 py-1.5 text-foreground focus:outline-hidden"
            >
              <option value="original">Original (PNG auto-converts to WebP)</option>
              <option value="image/webp">Force WebP (Modern & Compact)</option>
              <option value="image/jpeg">Force JPEG (Universal)</option>
            </select>
          </div>

          {/* Width constraint */}
          <div className="flex flex-col gap-1">
            <label className="font-medium text-foreground">
              Max width constraint (optional)
            </label>
            <input
              type="number"
              placeholder="e.g. 1920 (Blank keeps full size)"
              value={settings.maxWidth || ""}
              onChange={(e) => {
                const val = e.target.value ? parseInt(e.target.value, 10) : undefined;
                onSettingsChange({ maxWidth: val });
              }}
              className="rounded-lg border border-border bg-secondary/40 px-2.5 py-1.5 text-foreground placeholder:text-muted-foreground focus:outline-hidden"
            />
          </div>

        </div>
      )}

      {/* Reprocess banner if settings change with active queue */}
      {hasQueue && onApplyReprocess && (
        <div className="mt-3 flex items-center justify-between rounded-lg bg-secondary/60 px-3 py-2 text-xs">
          <span className="text-muted-foreground">Settings changed for active batch.</span>
          <button
            type="button"
            onClick={onApplyReprocess}
            className="rounded bg-foreground px-2.5 py-1 font-medium text-background hover:opacity-90 transition-opacity"
          >
            Apply to batch
          </button>
        </div>
      )}

    </div>
  );
};

export default CompressionSettingsBar;
