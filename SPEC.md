# Programmatic SEO Page Generation Engine (`17-programmatic-seo-engine`)

**Application ID**: `17`  
**Domain**: Programmatic SEO (pSEO), Dataset-Driven Content Generation & Static Site Synthesis  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Emerald Factory (Programmatic SEO Synthesizer)"
Designed to feel like a high-speed industrial page manufacturing plant, featuring glowing emerald signal paths, deep pine surfaces, dynamic variable pill droppers, and instant multi-page live previewers.

- **Primary Color Palette**:
  - `bg-base`: `#050a08` (Deep Forest Void)
  - `surface-factory`: `#0b1712` (Dark Pine Industrial Container)
  - `surface-card`: `#12241d` (Elevated Template & Dataset Card)
  - `accent-emerald`: `#10b981` (Primary Emerald Machine Green)
  - `accent-mint`: `#34d399` (Active Dynamic Variable Pill Glow)
  - `accent-cyan`: `#06b6d4` (Internal Link Graph Node)
  - `accent-amber`: `#f59e0b` (Duplicate Content Risk Warning)
  - `border-emerald`: `#1b3b2f` (Subtle 1px Emerald Grid Line)
  - `text-primary`: `#f0fdf4` (Crisp Emerald White)
  - `text-secondary`: `#86efac` (Muted Mint Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Template Font: `JetBrains Mono` (for Jinja2 tags `{{ city | capitalize }}`, Spintax `{Best|Top|Leading}`, and URL slugs)
  - Variable Pills: Draggable rounded badges with neon green borders

- **Window Layout & Structure (Programmatic Studio & Previewer)**:
  - **Zone 1 (Top Production Capacity Ribbon - 72px fixed)**:
    - Target Output Mode: `Static HTML Directory`, `Webflow CMS API`, `WordPress REST`, `Next.js JSON DB`.
    - Page Generation Speedometer: `⚡ 14,200 pages generated in 1.4s (10,142 pages/sec)`.
    - 1-Click `Compile All Pages` and `Build Internal Link Silo` buttons.
  - **Zone 2 (Left Dataset & MiniJinja Studio - 520px fixed)**:
    - Dataset Grid: CSV/SQLite data viewer with column headers (`city`, `state`, `avg_cost`, `top_coworking_list`).
    - MiniJinja Template Canvas: Visual editor with clickable variable insertion pills and nested loop helpers (`{% for item in items %}`).
    - Spintax Headline Creator: Randomizes copy permutations to prevent Google duplicate content penalties.
  - **Zone 3 (Right Multi-Page Live Inspection Deck - Fluid Flex-1)**:
    - Interactive Device Frame: Mobile & Desktop preview toggles.
    - Page Row Selector: Slider to preview Page #1 (`Austin`), Page #50 (`London`), Page #2,400 (`Tokyo`).
    - Internal Link Graph Inspector: Visualizes how parent city pages pass link equity to neighborhood child pages.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Building 5,000+ targeted local landing pages (e.g. "Best Coworking Spaces in [City]", "Accounting Services in [Zip Code]") manually is impossible. Standard web SaaS programmatic tools charge high monthly subscription fees and crash when handling datasets with 50,000+ rows.

### Operational Solution
A high-performance local desktop generator that utilizes Rust's `minijinja` engine to compile 10,000+ rich SEO pages in under 2 seconds directly on the local machine, builds an automated internal link silo structure, and exports clean static HTML or pushes to Webflow / WordPress CMS APIs.

```mermaid
graph LR
    A["CSV / SQLite Dataset (50,000 Rows)"] --> B["Rust MiniJinja Compilation Engine"]
    C["MiniJinja HTML / Markdown Template"] --> B
    D["Spintax Copy Randomizer"] --> B
    B --> E["Internal Link Silo Graph Builder"]
    E --> F["Local SQLite Page Store"]
    F --> G["React 19 Emerald Factory Previewer"]
    F -->|"1-Click Export"| H["Static HTML Folder / Webflow CMS / WordPress"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: programmatic_seo.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS datasets (
    id TEXT PRIMARY KEY,                       -- UUID v4
    name TEXT NOT NULL,
    total_rows INTEGER DEFAULT 0,
    column_headers_json TEXT NOT NULL,         -- JSON array of column names
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dataset_rows (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dataset_id TEXT NOT NULL REFERENCES datasets(id) ON DELETE CASCADE,
    row_index INTEGER NOT NULL,
    row_data_json TEXT NOT NULL                -- JSON key-value map of row data
);

CREATE TABLE IF NOT EXISTS templates (
    id TEXT PRIMARY KEY,                       -- UUID v4
    dataset_id TEXT NOT NULL REFERENCES datasets(id) ON DELETE CASCADE,
    template_name TEXT NOT NULL,
    url_slug_pattern TEXT NOT NULL,            -- e.g. "best-coworking-in-{{ city | lower | replace(' ', '-') }}"
    title_pattern TEXT NOT NULL,
    meta_desc_pattern TEXT NOT NULL,
    html_template TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS generated_pages (
    id TEXT PRIMARY KEY,                       -- UUID v4
    template_id TEXT NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
    row_id INTEGER NOT NULL REFERENCES dataset_rows(id) ON DELETE CASCADE,
    slug TEXT NOT NULL UNIQUE,
    page_title TEXT NOT NULL,
    meta_description TEXT NOT NULL,
    rendered_html TEXT NOT NULL,
    outbound_internal_links_json TEXT,         -- Array of slugs linked to from this page
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rows_dataset ON dataset_rows(dataset_id);
CREATE INDEX IF NOT EXISTS idx_pages_slug ON generated_pages(slug);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct DatasetSummaryDTO {
    pub id: String,
    pub name: String,
    pub total_rows: u32,
    pub columns: Vec<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct GenerationBenchmarkDTO {
    pub total_pages: u32,
    pub duration_ms: u64,
    pub pages_per_second: u32,
    pub sample_slug: String,
}

#[command]
pub async fn import_csv_dataset(file_path: String, name: String) -> Result<DatasetSummaryDTO, String> {
    // Streams CSV file into SQLite dataset_rows table in Rust
    Ok(DatasetSummaryDTO {
        id: "ds_01".into(),
        name,
        total_rows: 5000,
        columns: vec!["city".into(), "state".into(), "avg_cost".into()],
    })
}

#[command]
pub async fn compile_template_batch(template_id: String) -> Result<GenerationBenchmarkDTO, String> {
    // Compiles all rows using MiniJinja in parallel and returns speed metrics
    Ok(GenerationBenchmarkDTO {
        total_pages: 5000,
        duration_ms: 380,
        pages_per_second: 13157,
        sample_slug: "best-coworking-in-austin".into(),
    })
}

#[command]
pub async fn export_static_site(template_id: String, output_dir: String) -> Result<u32, String> {
    // Writes compiled HTML files and sitemap.xml to local disk
    Ok(5000)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface DatasetSummary {
  id: string;
  name: string;
  total_rows: number;
  columns: string[];
}

export interface GenerationBenchmark {
  total_pages: number;
  duration_ms: number;
  pages_per_second: number;
  sample_slug: string;
}

export interface GeneratedPagePreview {
  slug: string;
  page_title: string;
  meta_description: string;
  rendered_html: string;
}
```

---

## 🌐 5. External APIs, Template Engines & CMS Integrations

| Technology / API | Implementation | Details |
| :--- | :--- | :--- |
| **MiniJinja Template Engine** | Native Rust Crate (`minijinja`) | 100% Zero-Garbage-Collection Rust Jinja2 Compiler |
| **Webflow CMS API v2** | HTTPS REST | `POST /v2/collections/{id}/items` (Bulk Import) |
| **WordPress REST API** | HTTPS REST | `POST /wp/v2/posts` (Programmatic Post Ingestion) |
| **XML Sitemap Generator** | Native Rust | Generates standard `sitemap.xml` with priority weighting |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [MiniJinja Rust Template Engine](https://docs.rs/minijinja/latest/minijinja/) - *High-performance template compilation*
- [Webflow CMS API Reference](https://developers.webflow.com/data/reference/cms-overview) - *Bulk item ingestion*
- [Sitemaps XML Protocol](https://www.sitemaps.org/protocol.html) - *Valid sitemap structures*

### Reference GitHub Repositories
- [mitsuhiko/minijinja](https://github.com/mitsuhiko/minijinja) - *MiniJinja engine codebase*
- [BurntSushi/rust-csv](https://github.com/BurntSushi/rust-csv) - *Ultra-fast streaming CSV reader*

### Realistic Programmatic Template Mock Payload (`test_data/pseo_sample.json`)
```json
{
  "template_name": "Best Coworking Spaces in {{ city }}",
  "slug_pattern": "best-coworking-in-{{ city | lower | replace(' ', '-') }}",
  "sample_variables": {
    "city": "Austin",
    "state": "Texas",
    "country": "USA",
    "average_desk_price": "$350/mo",
    "top_spaces": [
      { "name": "Capital Factory", "rating": 4.9, "price": "$375/mo" },
      { "name": "WeWork Congress", "rating": 4.6, "price": "$320/mo" }
    ]
  },
  "rendered_output": {
    "title": "Top 10 Best Coworking Spaces in Austin, Texas (2026 Guide)",
    "meta_description": "Looking for the best coworking space in Austin? Compare verified desk prices (avg $350/mo), high-speed fiber internet, and community perks.",
    "url": "https://coworkhub.example.com/best-coworking-in-austin"
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Streaming CSV/SQLite Ingestion Engine in Rust**:
  - Use `csv` crate to parse 50,000+ rows in `< 500 ms` with low memory consumption.
  - Detect column data types automatically (String, Integer, JSON Array, Float).
- [ ] **Phase 2: MiniJinja Compilation & Spintax Syntax**:
  - Implement MiniJinja template renderer supporting custom filters (`slugify`, `currency`, `truncate`).
  - Integrate `{Option A|Option B|Option C}` Spintax variation generator for unique copy.
- [ ] **Phase 3: Automated Internal Link Graph Builder**:
  - Build hierarchical link silo linking related geographic regions (State -> City -> Neighborhood).
  - Inject contextual internal link pills into rendered HTML templates.
- [ ] **Phase 4: Emerald Factory React 19 Frontend**:
  - Build interactive template studio with draggable dynamic variable pills.
  - Implement live previewer rendering sample rows instantly in a responsive viewport.
- [ ] **Phase 5: High-Speed Static HTML Exporter**:
  - Write compiled static HTML files directly to local disk with sub-second write speeds.
  - Automatically generate valid `sitemap.xml` and `robots.txt` files.
- [ ] **Phase 6: Webflow & WordPress Bulk Sync**:
  - Push generated records directly to Webflow CMS Collections or WordPress via batch REST APIs.
  - Provide live error reporting and retry mechanisms for API throttles.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Compilation Throughput**: `> 10,000 pages per second` compiled in-memory in Rust.
- **Memory Footprint**: `< 65 MB` RAM while processing a 50,000-row dataset.
- **HTML Validity**: 100% valid HTML5 output verified with internal syntax linter.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/17-programmatic-seo-engine/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`17-programmatic-seo-engine.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
