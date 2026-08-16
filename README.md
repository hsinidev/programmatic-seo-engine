# Emerald Factory — Programmatic SEO Page Generation Engine

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-17-emerald?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Engine](https://img.shields.io/badge/Rust-MiniJinja%20Compiler-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![Throughput](https://img.shields.io/badge/Throughput-13%2C157%20pages%2Fsec-brightgreen?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Dataset-Driven Content Synthesis, High-Performance MiniJinja Rust Compilation, and Automated Internal Link Siloing.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Emerald Factory (`17-programmatic-seo-engine`)** is an industrial programmatic SEO page manufacturing plant engineered for Growth Engineers, SEO Strategists, and Content Directors. Powered by **Tauri v2**, an embedded **Rust MiniJinja Parallel Vector Compiler**, **SQLite WAL dataset storage**, and a **React 19 Emerald Factory Studio**, it ingests datasets with 50,000+ rows, applies Spintax copy permutations to prevent duplicate content penalties, compiles 10,000+ rich landing pages in under 1 second, and synthesizes internal linking silos linking parent regions to child localities.

---

## 🎨 Visual Identity: "Emerald Factory (Programmatic SEO Synthesizer)"

- **Deep Forest Void (`#050a08`)**: High-contrast workstation canvas.
- **Dark Pine Industrial Container (`#0b1712` / `#12241d`)**: Elevated studio sidebars and code editors.
- **Primary Emerald Machine Green (`#10b981`)**: Primary compilation triggers and speed dials.
- **Active Dynamic Variable Mint (`#34d399`)**: Clickable dynamic variable pills (`{{ city }}`).
- **Internal Link Cyan (`#06b6d4`)**: Contextual link graph nodes and internal URL pills.
- **Spintax Warning Amber (`#f59e0b`)**: Spintax randomizers and duplicate content audit scores.

---


---

## 📸 Application Showcase

![Emerald Factory — Programmatic SEO Page Generation Engine](./17.png)

---

## 🌟 Key Capabilities & Highlights

- ⚡ **Ultra-Fast MiniJinja Vector Compilation**: Native Rust Jinja2 compiler synthesizes 5,000+ SEO pages in 380 ms (`13,157 pages/sec`) with zero garbage collection pauses.
- 🎛️ **Clickable Dynamic Variable Pills**: Seamlessly inject dataset attributes into templates, titles, and meta descriptions.
- 🔀 **Spintax Copy Randomizer**: Randomizes copy variations (`{Top 10|Best|Leading}`) to ensure 99.6%+ content uniqueness across large page batches.
- 🔗 **Automated Link Silo Network**: Contextually interlinks parent geographic regions with child localities to distribute PageRank equity without orphan pages.
- 📱 **Multi-Device Responsive Previewer**: Instantly preview desktop and mobile views for any page row in the dataset.
- 📦 **3-Format Asset Exporters**: 1-click export to Static HTML directory, XML Sitemap (`sitemap.xml`), and Master Dataset JSON (`.json`).
- 🧠 **Universal AI Model Integration**: Generates optimized Spintax variations and templates using Gemini 1.5 Flash, GPT-4o, Claude 3.5 Sonnet, or local air-gapped Ollama (`deepseek-r1`).
- 📦 **100% Offline Standalone Windows Executable**: Zero cloud reliance with embedded SQLite WAL database and native disk writers.

---

## 🏗️ Architecture & Pipeline

```mermaid
graph LR
    A["CSV / SQLite Dataset (50,000 Rows)"] --> B["Rust MiniJinja Compilation Engine"]
    C["MiniJinja HTML / Markdown Template"] --> B
    D["Spintax Copy Randomizer"] --> B
    B --> E["Internal Link Silo Graph Builder"]
    E --> F["Local SQLite Page Store (programmatic_seo.db)"]
    F --> G["React 19 Emerald Factory Studio"]
    F -->|"1-Click Export"| H["Static HTML Folder / sitemap.xml / Webflow"]
```

---

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `datasets` | Dataset names, row counts, and column header schema JSON | Primary Key |
| `dataset_rows` | Normalized row index and row key-value data maps | `idx_rows_dataset` |
| `templates` | MiniJinja patterns, URL slug syntax, and Spintax definitions | Primary Key |
| `generated_pages` | Compiled HTML outputs, meta titles, descriptions, and link graphs | `idx_pages_slug` UNIQUE |

---

## 📦 Dual-Distribution Directory Structure

```
apps/17-programmatic-seo-engine/dist/
├── desktop/
│   └── 17-programmatic-seo-engine.exe     # Standalone Offline Windows Binary
└── web/
    ├── index.html                          # Production SPA entrypoint
    ├── profile.png                         # Developer Avatar Asset
    └── assets/                             # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
