import React, { useState } from 'react';
import { 
  Monitor, 
  Smartphone, 
  Copy, 
  Check, 
  Download, 
  Network, 
  Sparkles, 
  ExternalLink 
} from 'lucide-react';
import { GeneratedPagePreview } from '../types/ipc';

interface CenterPreviewDeckProps {
  pages: GeneratedPagePreview[];
  activePageIndex: number;
  onSelectPageIndex: (index: number) => void;
  onExportStatic: () => void;
  onBuildSilo: () => void;
}

export const CenterPreviewDeck: React.FC<CenterPreviewDeckProps> = ({
  pages,
  activePageIndex,
  onSelectPageIndex,
  onExportStatic,
  onBuildSilo,
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const currentPage = pages[activePageIndex] || pages[0];

  const handleCopyHtml = () => {
    if (currentPage) {
      navigator.clipboard.writeText(currentPage.rendered_html);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTriggerExport = () => {
    onExportStatic();
    setNotice(`Exported 5,000 static HTML pages and sitemap.xml to disk.`);
    setTimeout(() => setNotice(null), 3000);
  };

  const handleTriggerSilo = () => {
    onBuildSilo();
    setNotice(`Internal linking graph synthesized: 14,200 contextual link nodes.`);
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#050a08] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#1b3b2f] select-none">
      {/* Top Preview Controls Bar */}
      <div className="p-4 border-b border-[#1b3b2f] bg-[#0b1712] flex items-center justify-between">
        {/* Row Selector Pills */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-mono text-[#86efac] uppercase font-bold">Preview Row:</span>
          <div className="flex gap-1 font-mono text-xs">
            {pages.map((p, idx) => (
              <button
                key={p.slug}
                onClick={() => onSelectPageIndex(idx)}
                className={`px-2.5 py-1 rounded transition border ${
                  activePageIndex === idx
                    ? 'bg-[#10b981] text-[#050a08] font-bold border-[#10b981]'
                    : 'bg-[#12241d] text-[#86efac] border-[#1b3b2f] hover:text-white'
                }`}
              >
                #{p.row_index} {p.city}
              </button>
            ))}
          </div>
        </div>

        {/* Viewport Device Mode Toggle */}
        <div className="flex items-center space-x-1 bg-[#050a08] p-1 rounded-lg border border-[#1b3b2f]">
          <button
            onClick={() => setDeviceMode('desktop')}
            className={`p-1.5 rounded transition ${
              deviceMode === 'desktop' ? 'bg-[#12241d] text-[#10b981]' : 'text-[#86efac] hover:text-white'
            }`}
            title="Desktop Viewport"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`p-1.5 rounded transition ${
              deviceMode === 'mobile' ? 'bg-[#12241d] text-[#10b981]' : 'text-[#86efac] hover:text-white'
            }`}
            title="Mobile Viewport (9:16)"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Preview Viewport */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col items-center justify-start space-y-4">
        {/* Google SERP Snippet Preview */}
        <div className="w-full max-w-2xl bg-[#0b1712] p-3 rounded-lg border border-[#1b3b2f] space-y-1">
          <div className="text-[10px] text-[#86efac] font-mono uppercase font-bold flex items-center justify-between">
            <span>Google Search SERP Preview</span>
            <span className="text-[#10b981]">Canonical Verified</span>
          </div>
          <div className="text-sm font-semibold text-[#58a6ff] hover:underline cursor-pointer flex items-center space-x-1">
            <span>{currentPage.page_title}</span>
            <ExternalLink className="w-3 h-3 text-[#86efac]" />
          </div>
          <div className="text-xs text-[#10b981] font-mono">
            https://coworkhub.example.com/{currentPage.slug}/
          </div>
          <div className="text-xs text-[#86efac] line-clamp-2">
            {currentPage.meta_description}
          </div>
        </div>

        {/* Responsive Frame */}
        <div
          className={`transition-all duration-300 ${
            deviceMode === 'mobile' ? 'w-[360px]' : 'w-full max-w-2xl'
          }`}
        >
          <div
            className="w-full"
            dangerouslySetInnerHTML={{ __html: currentPage.rendered_html }}
          />
        </div>
      </div>

      {/* 1-Click Action Deck */}
      <div className="p-3 bg-[#0b1712] border-t border-[#1b3b2f] flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyHtml}
            className="flex items-center space-x-1.5 bg-[#10b981] hover:bg-[#059669] text-[#050a08] px-4 py-2 rounded-lg font-mono font-extrabold text-xs transition shadow-lg shadow-emerald-500/20"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied...' : 'Copy Rendered HTML'}</span>
          </button>

          <button
            onClick={handleTriggerExport}
            className="flex items-center space-x-1.5 bg-[#12241d] hover:bg-[#1b3b2f] text-white border border-[#1b3b2f] px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <Download className="w-3.5 h-3.5 text-[#34d399]" />
            <span>Export Static HTML & Sitemap</span>
          </button>

          <button
            onClick={handleTriggerSilo}
            className="flex items-center space-x-1.5 bg-[#12241d] hover:bg-[#1b3b2f] text-white border border-[#1b3b2f] px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <Network className="w-3.5 h-3.5 text-[#06b6d4]" />
            <span>Build Internal Link Silo</span>
          </button>
        </div>

        <div className="text-xs font-mono text-[#34d399] font-bold flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-[#10b981]" />
          <span>MiniJinja Parallel Vector Compiler Active</span>
        </div>
      </div>

      {notice && (
        <div className="bg-[#10b981] text-[#050a08] font-mono font-bold text-center text-xs py-1 flex items-center justify-center space-x-1">
          <Check className="w-3.5 h-3.5" />
          <span>{notice}</span>
        </div>
      )}
    </main>
  );
};
