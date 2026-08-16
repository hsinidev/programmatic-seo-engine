export interface DatasetSummary {
  id: string;
  name: string;
  total_rows: number;
  columns: string[];
}

export interface TemplateConfig {
  id: string;
  name: string;
  slug_pattern: string;
  title_pattern: string;
  meta_desc_pattern: string;
  html_template: string;
  spintax_headline: string;
}

export interface GenerationBenchmark {
  total_pages: number;
  duration_ms: number;
  pages_per_second: number;
  sample_slug: string;
}

export interface GeneratedPagePreview {
  row_index: number;
  city: string;
  state: string;
  country: string;
  avg_price: string;
  slug: string;
  page_title: string;
  meta_description: string;
  rendered_html: string;
  outbound_internal_links: string[];
}
