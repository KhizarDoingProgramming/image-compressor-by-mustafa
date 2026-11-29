import React from "react";
import { ShieldCheck } from "lucide-react";

export const Intro: React.FC = () => {
  return (
    <section className="pt-8 pb-6 text-center sm:pt-12 sm:pb-8">
      <div className="mx-auto max-w-2xl px-4">
        
        {/* Editorial Sub-label */}
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-widest uppercase text-muted-foreground mb-3">
          <ShieldCheck className="size-3.5 text-accent" />
          <span>Private &bull; In-Browser &bull; Zero Server Footprint</span>
        </div>

        {/* Editorial Title */}
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
          Intelligent image compression,{" "}
          <span className="font-serif italic text-accent">refined.</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Lossy and lossless client-side optimization. Images are processed directly on your hardware without leaving your browser.
        </p>

      </div>
    </section>
  );
};

export default Intro;
