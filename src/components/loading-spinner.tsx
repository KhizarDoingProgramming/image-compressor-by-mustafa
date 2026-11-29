import { Loader2 } from "lucide-react";

export const LoadingSpinner = ({ compressProgress }: { compressProgress: number }) => {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="relative flex items-center justify-center">
        <Loader2 className="size-8 animate-spin text-accent" />
      </div>

      <div className="mt-3 text-center">
        <h4 className="text-sm font-semibold text-foreground">
          Compressing Images locally
        </h4>
        <p className="mt-1 text-xs text-muted-foreground">
          {compressProgress === 100
            ? "Finalizing compression..."
            : `Processing batch: ${compressProgress}% completed`}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${Math.max(5, compressProgress)}%` }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;
