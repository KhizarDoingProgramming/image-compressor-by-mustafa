# Contributing to Image Compressor by Mustafa

Thank you for your interest in improving **Image Compressor by Mustafa**!

Whether you are fixing a bug, improving compression efficiency, refining mobile layouts, or enhancing accessibility, all genuine contributions are welcome.

---

## 🛠 Contribution Workflow

1. **Fork the Repository:** Click the "Fork" button on GitHub to create your own copy of the repository.
2. **Clone Locally:**
   ```bash
   git clone git@github.com:YOUR_USERNAME/image-compressor-by-mustafa.git
   cd image-compressor-by-mustafa
   ```
3. **Create a Feature Branch:**
   ```bash
   git checkout -b feat/your-improvement-name
   ```
4. **Install Dependencies & Test:**
   ```bash
   npm ci
   npm run lint
   npm run build
   ```
5. **Commit Your Work:** Write clear, concise commit messages.
6. **Submit a Pull Request:** Open a PR against the `master` or default branch of `KhizarDoingProgramming/image-compressor-by-mustafa`.

---

## 💡 Important Note on Contributions & GitHub

Cloning or forking this repository to your personal profile does not automatically add you to the contributor list of this repository.

Contributors are recognized here once a pull request is reviewed, approved, and merged into this project.

---

## ⚖️ Code Standards & Rules

- **Zero Remote Uploads:** Image compression must always remain 100% in-browser on the client side. Pull requests introducing third-party compression APIs or uploading files to external servers will not be accepted.
- **Maintain Performance:** Clean up any created `Blob` object URLs to avoid memory leaks.
- **Preserve Licenses:** Retain the MIT license and existing upstream attribution.
