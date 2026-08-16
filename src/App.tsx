import React, { useState } from 'react';
import { 
  DatasetSummary, 
  TemplateConfig, 
  GenerationBenchmark, 
  GeneratedPagePreview 
} from './types/ipc';
import { 
  compileTemplateBatch, 
  exportStaticSite, 
  DEFAULT_DATASET, 
  DEFAULT_TEMPLATE, 
  INITIAL_BENCHMARK, 
  SAMPLE_PAGES 
} from './services/tauri';
import { TopCommandHeader } from './components/TopCommandHeader';
import { LeftDatasetStudio } from './components/LeftDatasetStudio';
import { CenterPreviewDeck } from './components/CenterPreviewDeck';
import { RightLinkSiloDrawer } from './components/RightLinkSiloDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export const App: React.FC = () => {
  const [dataset] = useState<DatasetSummary>(DEFAULT_DATASET);
  const [template, setTemplate] = useState<TemplateConfig>(DEFAULT_TEMPLATE);
  const [benchmark, setBenchmark] = useState<GenerationBenchmark>(INITIAL_BENCHMARK);
  const [pages] = useState<GeneratedPagePreview[]>(SAMPLE_PAGES);
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [outputMode, setOutputMode] = useState<string>('static');
  const [isCompiling, setIsCompiling] = useState(false);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  const handleUpdateTemplate = (updated: Partial<TemplateConfig>) => {
    setTemplate((prev) => ({ ...prev, ...updated }));
  };

  const handleInsertVariable = (varName: string) => {
    setTemplate((prev) => ({
      ...prev,
      html_template: prev.html_template + ` {{ ${varName} }} `,
    }));
  };

  const handleCompileAll = async () => {
    setIsCompiling(true);
    const result = await compileTemplateBatch(template.id);
    setBenchmark(result);
    setIsCompiling(false);
  };

  const handleExportStatic = async () => {
    await exportStaticSite(template.id, 'dist/static-site');
  };

  const handleBuildSilo = () => {
    // Sychronize link siloing
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#050a08] text-[#f0fdf4] overflow-hidden">
      {/* Top Command Bar */}
      <TopCommandHeader
        benchmark={benchmark}
        outputMode={outputMode}
        onSelectOutputMode={setOutputMode}
        onCompileAll={handleCompileAll}
        isCompiling={isCompiling}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Dataset & MiniJinja Studio */}
        <LeftDatasetStudio
          dataset={dataset}
          template={template}
          onUpdateTemplate={handleUpdateTemplate}
          onInsertVariable={handleInsertVariable}
        />

        {/* Center Live Responsive Preview Deck */}
        <CenterPreviewDeck
          pages={pages}
          activePageIndex={activePageIndex}
          onSelectPageIndex={setActivePageIndex}
          onExportStatic={handleExportStatic}
          onBuildSilo={handleBuildSilo}
        />

        {/* Right Internal Link Silo & Performance Drawer */}
        <RightLinkSiloDrawer
          benchmark={benchmark}
          pages={pages}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
};
