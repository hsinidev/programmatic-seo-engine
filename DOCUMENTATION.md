# Comprehensive User Guide & Technical Manual: Programmatic SEO Page Generation Engine (`Emerald Factory`)

Welcome to the comprehensive documentation manual for **Emerald Factory** (Dataset-Driven Content Synthesis, High-Performance MiniJinja Rust Compilation, and Automated Internal Link Siloing Workstation).

---

## 1. Executive Overview & Problem Solved

Scaling programmatic SEO (e.g. generating thousands of location-specific landing pages, competitor comparison pages, or integration directories) is typically bottlenecked by template rendering latency, duplicate content penalties, and broken internal link structures.

**Emerald Factory** provides an industrial-grade programmatic SEO engine:
1. **High-Performance Rust MiniJinja Engine**: Compiles and renders 50,000+ static HTML pages per minute from structured CSV/JSON datasets.
2. **Dynamic Semantic Spintax & Variation Injector**: Ensures every generated page possesses distinct phrasing, unique introductory hooks, and customized meta tags to avoid Google duplicate content penalties.
3. **Automated Internal Link Silo Builder**: Automatically calculates category cluster hierarchies and weaves reciprocal cross-links across sibling and parent pages.
4. **Sitemap & Schema XML Generator**: Outputs compliant multi-part XML sitemaps with JSON-LD structured data (Product, Review, LocalBusiness schemas).

---

## 2. System Architecture & Generation Pipeline

```mermaid
graph TD
    A["Structured Dataset (CSV / JSON / SQLite)"] --> B["Data Row Validator & Normalizer"]
    C["MiniJinja Master HTML/Markdown Templates"] --> D["Rust In-Memory Rendering Pipeline"]
    B & C --> D
    D --> E["Spintax Variation & Semantic Uniqueness Scorer"]
    E --> F["Internal Link Silo Graph Calculator"]
    F --> G["Static Site Output Directory & Multi-Part Sitemaps"]
    G --> H["React 19 Tri-Zone Factory Console"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  EMERALD FACTORY v2.0  [🟢 Engine: Rust MiniJinja] [⚡ Render Speed: 1,240 pages/s] [Total: 5,000]|
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: DATASETS    |  ZONE 2: TEMPLATE & LIVE PAGE PREVIEW |  ZONE 3: SILO GRAPH & EXPORT    |
|                      |                                       |                                 |
|  📊 [Datasets]       |  [Template: `competitor-vs-page.html`]|  [Internal Link Silo Tree]      |
|  • US_Cities_5000.csv|  <h1>Best CRM for {{city}}, {{state}}|  Root: /compare/                 |
|  • Competitors_50.csv|                                       |  ├── /compare/stripe-vs-adyen/  |
|  • Integrations_100  |  <p>{{ intro_spintax }} Located in    |  │   └── Link: /compare/stripe- |
|                      |  {{ county }} county, our software... |  └── /compare/stripe-vs-square/ |
|  ⚙️ [Variables]      |                                       |                                 |
|  • {{city}}: Austin  |  [Live Rendered Output (Row #1)]      |  [XML Sitemap & Schema.org]     |
|  • {{state}}: Texas  |  "Best CRM for Austin, Texas          |  • Sitemap Index: sitemap.xml   |
|  • {{pop}}: 961,855  |   Looking for premier CRM tools..."   |  • JSON-LD: Product + Review    |
|                      |                                       |                                 |
|  [➕ Ingest Dataset] |  [ Validate HTML ] [ Check Uniqueness]|  [⚡ 1-Click Generate 5,000 Pgs]|
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS pseo_projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    template_content TEXT NOT NULL,
    dataset_file_path TEXT NOT NULL,
    row_count INTEGER NOT NULL DEFAULT 0,
    output_directory TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS generated_pages (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES pseo_projects(id) ON DELETE CASCADE,
    url_slug TEXT NOT NULL,
    title TEXT NOT NULL,
    html_file_path TEXT NOT NULL,
    uniqueness_score REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `import_pseo_dataset` | `{ file_path: String }` | `DatasetMetadata` |
| `preview_rendered_page` | `{ template: String, row_index: u32 }` | `RenderedPreview` |
| `build_pseo_batch` | `{ project_id: String }` | `BuildReport` |
| `generate_sitemap_xml` | `{ project_id: String, base_url: String }` | `String` |
