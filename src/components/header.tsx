import React from "react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/mode-toggle";
import { Star } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/90 backdrop-blur-md transition-colors">
      <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <BrandLogo size={32} />
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-semibold tracking-tight text-foreground sm:text-base">
                Image Compressor
              </span>
              <span className="text-[9px] font-mono font-medium uppercase tracking-widest text-accent">
                by Mustafa
              </span>
            </div>
            <span className="hidden text-[11px] text-muted-foreground sm:inline-block">
              In-browser image optimization
            </span>
          </div>
        </div>

        {/* Right side: GitHub Profile, Star Repo, Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* GitHub Profile */}
          <a
            href="https://github.com/KhizarDoingProgramming"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all sm:inline-flex"
            title="Visit Mustafa on GitHub"
          >
            {/* Authentic GitHub Octocat Logo */}
            <svg
              className="size-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span>KhizarDoingProgramming</span>
          </a>

          {/* Star Repo Badge / Action */}
          <a
            href="https://github.com/KhizarDoingProgramming/image-compressor-by-mustafa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2.5 py-1 text-xs font-medium text-foreground hover:border-accent/40 hover:bg-secondary/70 transition-all shadow-2xs"
            title="Star Image Compressor by Mustafa on GitHub"
          >
            <Star className="size-3 text-accent fill-accent" />
            <span className="hidden xs:inline">Star on GitHub</span>
            <span className="xs:hidden">Star</span>
          </a>

          <div className="h-4 w-px bg-border/60 mx-0.5 hidden sm:block" />

          {/* Theme Toggle */}
          <ThemeToggle />

        </div>

      </div>
    </header>
  );
};

export default Header;
