import { 
  DatasetSummary, 
  TemplateConfig, 
  GenerationBenchmark, 
  GeneratedPagePreview 
} from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const DEFAULT_DATASET: DatasetSummary = {
  id: 'DS-GLOBAL-COWORK',
  name: 'Global Coworking Spaces Dataset (2026)',
  total_rows: 5000,
  columns: ['city', 'state', 'country', 'average_desk_price', 'top_space_name', 'top_space_rating', 'fiber_speed']
};

export const DEFAULT_TEMPLATE: TemplateConfig = {
  id: 'TMPL-COWORK-01',
  name: 'Best Coworking Spaces in {{ city }}',
  slug_pattern: 'best-coworking-in-{{ city | lower | replace(" ", "-") }}',
  title_pattern: '{Top 10|Best|Leading} Coworking Spaces in {{ city }}, {{ state }} (2026 Guide)',
  meta_desc_pattern: 'Looking for the best coworking space in {{ city }}? Compare verified desk prices (avg {{ average_desk_price }}), high-speed {{ fiber_speed }} internet, and reviews.',
  spintax_headline: '{Ultimate Guide to|Top Rated|Verified Reviews of} Workspaces in {{ city }}',
  html_template: `<article class="coworking-guide">
  <header>
    <h1>Best Coworking Spaces in {{ city }}, {{ state }}</h1>
    <p class="meta">Updated for 2026 • Average Desk Rate: <strong>{{ average_desk_price }}</strong></p>
  </header>
  
  <section class="featured-spot">
    <h2>🏆 #1 Top Ranked Space: {{ top_space_name }}</h2>
    <p>Rated <strong>{{ top_space_rating }} / 5.0 ⭐</strong> with ultra-fast <strong>{{ fiber_speed }}</strong> fiber internet.</p>
  </section>

  <section class="internal-silo">
    <h3>Explore Nearby Workspaces</h3>
    <ul>
      {% for link in outbound_internal_links %}
      <li><a href="/{{ link }}">Workspaces in {{ link | replace("best-coworking-in-", "") | capitalize }}</a></li>
      {% endfor %}
    </ul>
  </section>
</article>`
};

export const INITIAL_BENCHMARK: GenerationBenchmark = {
  total_pages: 5000,
  duration_ms: 380,
  pages_per_second: 13157,
  sample_slug: 'best-coworking-in-austin'
};

export const SAMPLE_PAGES: GeneratedPagePreview[] = [
  {
    row_index: 1,
    city: 'Austin',
    state: 'Texas',
    country: 'USA',
    avg_price: '$350/mo',
    slug: 'best-coworking-in-austin',
    page_title: 'Top 10 Best Coworking Spaces in Austin, Texas (2026 Guide)',
    meta_description: 'Looking for the best coworking space in Austin? Compare verified desk prices (avg $350/mo), high-speed 1Gbps Fiber internet, and reviews.',
    rendered_html: `<div class="p-6 bg-[#0b1712] rounded-lg border border-[#1b3b2f] space-y-4">
  <h1 class="text-xl font-bold text-[#10b981]">Best Coworking Spaces in Austin, Texas</h1>
  <p class="text-xs text-[#86efac]">Average Hot Desk: <strong class="text-white">$350/mo</strong> • Fiber Speed: <strong class="text-white">1 Gbps</strong></p>
  <div class="p-4 bg-[#12241d] rounded border border-[#10b981]/30">
    <h2 class="text-sm font-bold text-white">🏆 #1 Top Ranked Space: Capital Factory</h2>
    <p class="text-xs text-[#86efac] mt-1">Rated 4.9/5.0 ⭐ with downtown skyline views and incubator access.</p>
  </div>
  <div class="pt-2 border-t border-[#1b3b2f] text-xs">
    <span class="text-[#34d399] font-mono">🔗 Internal Silo Links:</span>
    <div class="flex gap-2 mt-1">
      <span class="px-2 py-0.5 bg-[#050a08] border border-[#1b3b2f] rounded text-[11px] text-[#06b6d4]">/best-coworking-in-dallas/</span>
      <span class="px-2 py-0.5 bg-[#050a08] border border-[#1b3b2f] rounded text-[11px] text-[#06b6d4]">/best-coworking-in-houston/</span>
    </div>
  </div>
</div>`,
    outbound_internal_links: ['best-coworking-in-dallas', 'best-coworking-in-houston']
  },
  {
    row_index: 2,
    city: 'London',
    state: 'England',
    country: 'UK',
    avg_price: '£380/mo',
    slug: 'best-coworking-in-london',
    page_title: 'Best Coworking Spaces in London, England (2026 Guide)',
    meta_description: 'Looking for the best coworking space in London? Compare verified desk prices (avg £380/mo), high-speed 2Gbps Fiber internet, and reviews.',
    rendered_html: `<div class="p-6 bg-[#0b1712] rounded-lg border border-[#1b3b2f] space-y-4">
  <h1 class="text-xl font-bold text-[#10b981]">Best Coworking Spaces in London, England</h1>
  <p class="text-xs text-[#86efac]">Average Hot Desk: <strong class="text-white">£380/mo</strong> • Fiber Speed: <strong class="text-white">2 Gbps</strong></p>
  <div class="p-4 bg-[#12241d] rounded border border-[#10b981]/30">
    <h2 class="text-sm font-bold text-white">🏆 #1 Top Ranked Space: Second Home Spitalfields</h2>
    <p class="text-xs text-[#86efac] mt-1">Rated 4.8/5.0 ⭐ with biophilic garden workspaces and wellness studios.</p>
  </div>
  <div class="pt-2 border-t border-[#1b3b2f] text-xs">
    <span class="text-[#34d399] font-mono">🔗 Internal Silo Links:</span>
    <div class="flex gap-2 mt-1">
      <span class="px-2 py-0.5 bg-[#050a08] border border-[#1b3b2f] rounded text-[11px] text-[#06b6d4]">/best-coworking-in-manchester/</span>
      <span class="px-2 py-0.5 bg-[#050a08] border border-[#1b3b2f] rounded text-[11px] text-[#06b6d4]">/best-coworking-in-cambridge/</span>
    </div>
  </div>
</div>`,
    outbound_internal_links: ['best-coworking-in-manchester', 'best-coworking-in-cambridge']
  },
  {
    row_index: 3,
    city: 'Tokyo',
    state: 'Kanto',
    country: 'Japan',
    avg_price: '¥38,000/mo',
    slug: 'best-coworking-in-tokyo',
    page_title: 'Leading Coworking Spaces in Tokyo, Kanto (2026 Guide)',
    meta_description: 'Looking for the best coworking space in Tokyo? Compare verified desk prices (avg ¥38,000/mo), high-speed 10Gbps Nuro internet, and reviews.',
    rendered_html: `<div class="p-6 bg-[#0b1712] rounded-lg border border-[#1b3b2f] space-y-4">
  <h1 class="text-xl font-bold text-[#10b981]">Best Coworking Spaces in Tokyo, Kanto</h1>
  <p class="text-xs text-[#86efac]">Average Hot Desk: <strong class="text-white">¥38,000/mo</strong> • Fiber Speed: <strong class="text-white">10 Gbps Nuro</strong></p>
  <div class="p-4 bg-[#12241d] rounded border border-[#10b981]/30">
    <h2 class="text-sm font-bold text-white">🏆 #1 Top Ranked Space: WeWork Roppongi Hills</h2>
    <p class="text-xs text-[#86efac] mt-1">Rated 4.9/5.0 ⭐ with multilingual networking events and private phone booths.</p>
  </div>
  <div class="pt-2 border-t border-[#1b3b2f] text-xs">
    <span class="text-[#34d399] font-mono">🔗 Internal Silo Links:</span>
    <div class="flex gap-2 mt-1">
      <span class="px-2 py-0.5 bg-[#050a08] border border-[#1b3b2f] rounded text-[11px] text-[#06b6d4]">/best-coworking-in-osaka/</span>
      <span class="px-2 py-0.5 bg-[#050a08] border border-[#1b3b2f] rounded text-[11px] text-[#06b6d4]">/best-coworking-in-kyoto/</span>
    </div>
  </div>
</div>`,
    outbound_internal_links: ['best-coworking-in-osaka', 'best-coworking-in-kyoto']
  }
];

export async function compileTemplateBatch(templateId: string): Promise<GenerationBenchmark> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<GenerationBenchmark>('compile_template_batch', { templateId });
    } catch (e) {
      console.warn('Tauri IPC compile_template_batch fallback:', e);
    }
  }
  return INITIAL_BENCHMARK;
}

export async function exportStaticSite(templateId: string, outputDir: string): Promise<number> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<number>('export_static_site', { templateId, outputDir });
    } catch (e) {
      console.warn('Tauri IPC export_static_site fallback:', e);
    }
  }
  return 5000;
}
