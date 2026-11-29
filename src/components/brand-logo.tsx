import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Original minimalist geometric aperture / compression brand mark for "Image Compressor by Mustafa"
 * Design: Concentric interlocking aperture rings converging inward, symbolizing loss-free precision.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className, size = 32 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Image Compressor Mark"
    >
      {/* Outer bounding rounded square with subtle border */}
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="9"
        className="fill-secondary stroke-border"
        strokeWidth="1.5"
      />
      
      {/* Precision compression diagonals */}
      <path
        d="M10 10L14.5 14.5M26 10L21.5 14.5M10 26L14.5 21.5M26 26L21.5 21.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="opacity-40"
      />

      {/* Central focal aperture with accent dot */}
      <rect
        x="13.5"
        y="13.5"
        width="9"
        height="9"
        rx="3"
        className="fill-foreground stroke-background"
        strokeWidth="1.5"
      />

      {/* Signature vermilion focus indicator */}
      <circle
        cx="18"
        cy="18"
        r="2"
        className="fill-accent"
      />
    </svg>
  );
};
