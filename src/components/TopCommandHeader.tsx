import React from 'react';
import { 
  Zap, 
  Layers, 
  Sparkles, 
  Settings, 
  Activity, 
  CheckCircle2, 
  ChevronDown 
} from 'lucide-react';
import { GenerationBenchmark } from '../types/ipc';

interface TopCommandHeaderProps {
  benchmark: GenerationBenchmark;
  outputMode: string;
  onSelectOutputMode: (mode: string) => void;
  onCompileAll: () => void;
  isCompiling: boolean;
  onOpenAISettings: () => void;
}

export const TopCommandHeader: React.FC<TopCommandHeaderProps> = ({
  benchmark,
  outputMode,
  onSelectOutputMode,
  onCompileAll,
  isCompiling,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#0b1712] border-b border-[#1b3b2f] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Factory Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#050a08] border border-[#10b981] flex items-center justify-center shadow-lg shadow-emerald-500/10">
          <Zap className="w-5 h-5 text-[#10b981]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Emerald Factory
            </h1>
            <span className="text-[10px] bg-[#12241d] text-[#10b981] border border-[#10b981]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              PSEO-17
            </span>
          </div>
          <p className="text-[11px] text-[#86efac] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>Programmatic SEO Synthesizer & MiniJinja Compiler Core</span>
          </p>
        </div>
      </div>

      {/* Production Capacity & Speedometer */}
      <div className="hidden lg:flex items-center space-x-6">
        {/* Output Mode Selector */}
        <div className="flex items-center space-x-2 bg-[#050a08] px-3 py-1.5 rounded-lg border border-[#1b3b2f]">
          <Layers className="w-4 h-4 text-[#34d399]" />
          <span className="text-[10px] text-[#86efac] uppercase font-mono font-bold">Target:</span>
          <div className="relative">
            <select
              value={outputMode}
              onChange={(e) => onSelectOutputMode(e.target.value)}
              className="bg-transparent text-xs font-bold text-white font-mono focus:outline-none appearance-none pr-5 cursor-pointer"
            >
              <option value="static" className="bg-[#0b1712]">Static HTML Directory</option>
              <option value="webflow" className="bg-[#0b1712]">Webflow CMS API</option>
              <option value="wordpress" className="bg-[#0b1712]">WordPress REST v2</option>
              <option value="nextjs" className="bg-[#0b1712]">Next.js JSON DB</option>
            </select>
            <ChevronDown className="w-3 h-3 text-[#86efac] absolute right-0 top-1 pointer-events-none" />
          </div>
        </div>

        {/* Speedometer */}
        <div className="flex items-center space-x-2.5 bg-[#050a08] px-3 py-1.5 rounded-lg border border-[#1b3b2f]">
          <Activity className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#86efac] uppercase font-mono font-bold">Throughput</div>
            <div className="text-xs font-bold text-[#10b981] font-mono">
              {benchmark.pages_per_second.toLocaleString()} pages/sec
            </div>
          </div>
        </div>

        {/* Total Compiled Pages */}
        <div className="flex items-center space-x-2.5 bg-[#050a08] px-3 py-1.5 rounded-lg border border-[#1b3b2f]">
          <CheckCircle2 className="w-4 h-4 text-[#06b6d4]" />
          <div>
            <div className="text-[10px] text-[#86efac] uppercase font-mono font-bold">Compiled Dataset</div>
            <div className="text-xs font-bold text-[#06b6d4] font-mono">
              {benchmark.total_pages.toLocaleString()} Pages ({benchmark.duration_ms}ms)
            </div>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onCompileAll}
          disabled={isCompiling}
          className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition shadow-md ${
            isCompiling
              ? 'bg-[#12241d] text-[#86efac] cursor-not-allowed'
              : 'bg-[#10b981] hover:bg-[#059669] text-[#050a08] font-extrabold shadow-emerald-500/20'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isCompiling ? 'animate-spin' : ''}`} />
          <span>{isCompiling ? 'Compiling Rust...' : 'Compile All Pages'}</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#12241d] hover:bg-[#1b3b2f] text-[#86efac] hover:text-white border border-[#1b3b2f] rounded-lg transition shadow-sm"
          title="Configure Multimodal AI Models"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
