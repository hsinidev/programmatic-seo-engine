import React from 'react';
import { 
  Database, 
  Code2, 
  Sparkles, 
  Plus, 
  FileText 
} from 'lucide-react';
import { DatasetSummary, TemplateConfig } from '../types/ipc';

interface LeftDatasetStudioProps {
  dataset: DatasetSummary;
  template: TemplateConfig;
  onUpdateTemplate: (updated: Partial<TemplateConfig>) => void;
  onInsertVariable: (varName: string) => void;
}

export const LeftDatasetStudio: React.FC<LeftDatasetStudioProps> = ({
  dataset,
  template,
  onUpdateTemplate,
  onInsertVariable,
}) => {
  return (
    <aside className="w-96 bg-[#0b1712] border-r border-[#1b3b2f] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header */}
      <div className="p-3 border-b border-[#1b3b2f] bg-[#050a08] space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Database className="w-3.5 h-3.5 text-[#10b981]" />
            <span>Dataset & MiniJinja Studio</span>
          </div>
          <span className="text-[10px] bg-[#12241d] text-[#34d399] border border-[#34d399]/40 px-1.5 py-0.5 rounded font-mono font-bold">
            {dataset.total_rows.toLocaleString()} Rows
          </span>
        </div>
        <p className="text-[11px] text-[#86efac] truncate">{dataset.name}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {/* Dynamic Variable Pills */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono text-[#86efac] uppercase font-bold flex items-center justify-between">
            <span>Clickable Variable Pills</span>
            <span className="text-[#34d399] text-[10px] font-bold">Jinja2 Ready</span>
          </div>

          <div className="flex flex-wrap gap-1 bg-[#050a08] p-2 rounded-lg border border-[#1b3b2f]">
            {dataset.columns.map((col) => (
              <button
                key={col}
                onClick={() => onInsertVariable(col)}
                className="flex items-center space-x-1 px-2 py-0.5 bg-[#12241d] hover:bg-[#1b3b2f] text-[#34d399] hover:text-white border border-[#34d399]/40 hover:border-[#10b981] rounded-full text-[10px] font-mono transition shadow-sm"
                title={`Insert {{ ${col} }} into active template`}
              >
                <Plus className="w-2.5 h-2.5" />
                <span>{`{{ ${col} }}`}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Spintax Headline Randomizer */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono text-[#86efac] uppercase font-bold flex items-center space-x-1">
            <Sparkles className="w-3 h-3 text-[#f59e0b]" />
            <span>Spintax Headline Randomizer</span>
          </label>
          <input
            type="text"
            value={template.spintax_headline}
            onChange={(e) => onUpdateTemplate({ spintax_headline: e.target.value })}
            className="w-full bg-[#050a08] text-xs text-white p-2 rounded border border-[#1b3b2f] font-mono focus:outline-none focus:border-[#10b981]"
          />
        </div>

        {/* URL Slug Pattern */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono text-[#86efac] uppercase font-bold flex items-center space-x-1">
            <Code2 className="w-3 h-3 text-[#06b6d4]" />
            <span>URL Slug Pattern</span>
          </label>
          <input
            type="text"
            value={template.slug_pattern}
            onChange={(e) => onUpdateTemplate({ slug_pattern: e.target.value })}
            className="w-full bg-[#050a08] text-xs text-white p-2 rounded border border-[#1b3b2f] font-mono focus:outline-none focus:border-[#10b981]"
          />
        </div>

        {/* Meta Description Pattern */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono text-[#86efac] uppercase font-bold flex items-center space-x-1">
            <FileText className="w-3 h-3 text-[#34d399]" />
            <span>Meta Description Pattern</span>
          </label>
          <textarea
            rows={3}
            value={template.meta_desc_pattern}
            onChange={(e) => onUpdateTemplate({ meta_desc_pattern: e.target.value })}
            className="w-full bg-[#050a08] text-xs text-white p-2 rounded border border-[#1b3b2f] font-mono leading-relaxed resize-none focus:outline-none focus:border-[#10b981]"
          />
        </div>

        {/* MiniJinja HTML Template Canvas */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#86efac] uppercase font-bold">
            <span>MiniJinja HTML Template</span>
            <span className="text-[#10b981]">Zero GC Rust Engine</span>
          </div>
          <textarea
            rows={8}
            value={template.html_template}
            onChange={(e) => onUpdateTemplate({ html_template: e.target.value })}
            className="w-full bg-[#050a08] text-xs text-white p-2 rounded border border-[#1b3b2f] font-mono leading-relaxed resize-none focus:outline-none focus:border-[#10b981]"
          />
        </div>
      </div>
    </aside>
  );
};
