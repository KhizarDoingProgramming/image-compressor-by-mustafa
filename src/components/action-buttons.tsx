import React from "react";
import { Download, RefreshCw } from "lucide-react";
import { downloadZip } from "@/lib/download";
import { formatBytes } from "@/lib/utils";
import { Button } from "./ui/button";

interface ActionButtonsProps {
  zipFile: Blob | null;
  onReset: () => void;
  completedCount: number;
  totalSavedBytes: number;
  overallSavingsPercent: string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  zipFile,
  onReset,
  completedCount,
  totalSavedBytes,
  overallSavingsPercent,
}) => {
  if (completedCount === 0) return null;

  return (
    <div className="mx-auto mt-6 flex w-full max-w-3xl flex-col gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
      
      {/* Aggregate Stats */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-foreground">
            {completedCount} {completedCount === 1 ? "Image" : "Images"} Optimized
          </span>
          <span className="rounded bg-success-bg px-1.5 py-0.5 text-[10px] font-mono font-bold text-success">
            -{overallSavingsPercent}% Space Saved
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          Recovered <span className="font-medium text-foreground">{formatBytes(totalSavedBytes)}</span> total
        </p>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2 self-end sm:self-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="gap-1.5 text-xs text-muted-foreground hover:text-destructive h-8 px-2.5"
        >
          <RefreshCw className="size-3" />
          Clear
        </Button>

        <Button
          size="sm"
          onClick={() => downloadZip(zipFile)}
          className="gap-1.5 bg-foreground text-background hover:opacity-90 h-8 px-3 text-xs"
        >
          <Download className="size-3.5" />
          Download All (ZIP)
        </Button>
      </div>

    </div>
  );
};

export default ActionButtons;
