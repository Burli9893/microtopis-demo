# AGENTS.md & GEMINI.md — MicroTop Piese Auto Iași (Demo)

- **Project:** Redesigned static React 18 + Vite + TypeScript + Tailwind showcase/demo for `https://www.microtopis.ro/` (Micro Top S.R.L., Iași — CUI RO6041891, founded 1994).
- **Live Demo URLs:**
  - HTTPS GitHub Pages: `https://burli9893.github.io/microtopis-demo/`
  - Backup Oracle Nginx: `http://132.226.201.117/demo/microtopis/`
- **Portability:** `vite.config.ts` uses `base: './'`, so `dist/` deploys cleanly on any shared cPanel hosting (`microtopis.ro`) or subfolder without rebuilding.
- **Commands:** `npm run typecheck`, `npm run build`. Never commit `node_modules/` or `dist/`.
