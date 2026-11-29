<div align="center">
  <img src="https://raw.githubusercontent.com/KhizarDoingProgramming/image-compressor-by-mustafa/master/public/logo.svg" width="64" height="64" alt="Image Compressor by Mustafa" />
  <h1>Image Compressor</h1>
  <p><strong>by Mustafa Khizar</strong></p>
  <p><em>Your images called. They need to lose some weight.</em></p>

  <p>
    <a href="https://imgcompressx.vercel.app">
      <img src="https://img.shields.io/badge/Live_Demo-imgcompressx.vercel.app-E24A2A?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
    </a>
  </p>

  <p>
    <a href="https://github.com/KhizarDoingProgramming/image-compressor-by-mustafa/stargazers">
      <img src="https://img.shields.io/github/stars/KhizarDoingProgramming/image-compressor-by-mustafa?style=flat&color=E24A2A" alt="GitHub Stars" />
    </a>
    <a href="https://github.com/KhizarDoingProgramming/image-compressor-by-mustafa/blob/master/LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-black.svg?style=flat" alt="MIT License" />
    </a>
    <a href="https://github.com/KhizarDoingProgramming">
      <img src="https://img.shields.io/badge/Creator-Mustafa_Khizar-1C1917?style=flat&logo=github" alt="GitHub Profile" />
    </a>
    <img src="https://img.shields.io/badge/Privacy-100%25_In--Browser-15803D?style=flat" alt="100% Client-Side" />
  </p>
</div>

<br/>

> **🚀 Try it live:** **[imgcompressx.vercel.app](https://imgcompressx.vercel.app)** — fast, client-side, zero cloud uploads.

---

## ⚡ What is this?

Most web compressors upload your private images to an offshore cloud server, queue them behind artificial limits, slap on watermarks, or badger you for monthly subscriptions.

**Image Compressor by Mustafa** is a completely redesigned, browser-native image optimization workspace. It performs high-fidelity JPEG, PNG, and WebP compression directly on your local device hardware using the HTML5 Canvas API and `compressorjs`.

Zero uploads. Zero APIs. Zero rate limits. Your photos never leave your device.

This project is an independently maintained redesign built on top of an [MIT-licensed open-source foundation](#-license--attribution). The entire UI, branding, design system, and user experience have been rebuilt from scratch by [Mustafa Khizar](https://github.com/KhizarDoingProgramming).

---

## ✨ Features

- **100% Local In-Browser Processing:** Image crunching happens entirely in client memory. No remote servers ever see your files.
- **Smart Compression Mode:** Automatically computes ideal quality thresholds and target formats based on file weight.
- **Manual Granular Control:** Fine-tune compression quality (15% to 95%), force target output formats, or define dimension limits.
- **Interactive Before / After Comparison:** Inspect original vs. compressed pixel fidelity using an interactive split-pane slider before downloading.
- **Batch Processing & ZIP Downloads:** Drag in dozens of images at once and download everything packaged cleanly into a single ZIP file.
- **Oversize Safety Fallback:** If re-compressing an already-lossy image would result in a larger file, the engine automatically detects it and retains the original to protect file size and visual fidelity.
- **Refined Editorial UI:** Polished light & dark modes with thoughtful typography, tactile controls, and zero generic template clutter.

---

## 🔍 Supported Formats

| Input Format | Output Format | Processing Method |
|---|---|---|
| **JPEG / JPG** | JPEG | Native canvas lossy compression via quality factor |
| **PNG** | WebP *(Disclosed in UI)* | Converts PNG to modern WebP for significant file reduction |
| **WEBP** | WebP | Direct lossy canvas compression |

*Note: Animated GIFs, animated APNGs, SVG vectors, and specialized formats (TIFF, HEIC) are rejected at file selection to prevent unintentional canvas flattening.*

---

## 🔮 A Little Technical Magic

When an image is dropped into the compressor:

1. **Local Pipeline:** File objects are read locally into Blob URLs.
2. **Dimension Extraction:** Native browser `Image` elements parse natural dimensions without blocking rendering.
3. **Canvas Compression:** `CompressorJS` draws the image onto an offscreen canvas and exports it via `toBlob()`.
4. **Memory Cleanup:** All created Object URLs are tracked in an active registry and automatically revoked upon reset, item removal, or page unload to prevent memory leaks on lower-spec machines.

---

## 💻 Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4
- **Primitives:** Radix UI (`DropdownMenu`, `Slot`), Lucide Icons, Sonner Toasts
- **Compression & ZIP:** `compressorjs`, `jszip`

---

## 🚀 Run Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### Setup
```bash
# Clone the repository
git clone git@github.com:KhizarDoingProgramming/image-compressor-by-mustafa.git

# Enter project directory
cd image-compressor-by-mustafa

# Install dependencies
npm ci

# Launch local dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production
```bash
npm run build
```
Production assets are generated in the `dist/` directory, configured and ready for static hosting on Vercel or Cloudflare Pages.

---

## 🤝 Clone with Respect

> **"Clone it, learn from it, remix it — just don't pretend you made the original."**

This is an open-source project released under the **MIT License**. You are welcome to fork it, inspect the code, modify it, and build your own tools on top of it.

If you share or publish your own version:
1. Please preserve the original license and copyright notices.
2. Give credit and link back to this repository.
3. Keep in mind that cloning this repository to your own account does not automatically make you a contributor to the upstream repository. If you'd like your work featured here, submit a pull request!

---

## 🛠️ Contributing

Found a bug or have a suggestion? Contributions are welcome:

1. Fork this repository.
2. Create a clean feature branch (`git checkout -b feat/my-improvement`).
3. Commit your changes with clear messages (`git commit -m 'feat: improve WebP conversion fallback'`).
4. Push to your branch and open a Pull Request.

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## ⚖️ License & Attribution

- Created, redesigned & maintained by **[Mustafa Khizar](https://github.com/KhizarDoingProgramming)**.
- Original upstream compression engine by **[Abue Ammar](https://github.com/abue-ammar)**, licensed under MIT.
- Full license details in [LICENSE](LICENSE).

---

<div align="center">
  <p>⭐ Star this repo if it saved you from bloated images!</p>
  <p><strong><a href="https://github.com/KhizarDoingProgramming/image-compressor-by-mustafa">github.com/KhizarDoingProgramming/image-compressor-by-mustafa</a></strong></p>
</div>
