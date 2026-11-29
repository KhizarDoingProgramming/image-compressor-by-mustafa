import React from "react";
import { BrandLogo } from "@/components/brand-logo";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-border/60 bg-secondary/30 py-10 transition-colors">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left">
        
        {/* Left: Brand info */}
        <div className="flex items-center gap-3">
          <BrandLogo size={28} />
          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">
              Image Compressor
            </p>
            <p className="text-xs text-muted-foreground">
              Built with precision by{" "}
              <a
                href="https://github.com/KhizarDoingProgramming"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4"
              >
                Mustafa
              </a>
            </p>
          </div>
        </div>

        {/* Right: Architecture & Privacy */}
        <div className="flex flex-col text-xs text-muted-foreground sm:items-end">
          <p>
            100% In-Browser &bull; Zero Server Footprint &bull; Private & Fast
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
