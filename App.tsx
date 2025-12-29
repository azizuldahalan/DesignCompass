import React, { useState, useEffect } from 'react';
import { STYLES } from './constants';
import { ViewType, ThemeConfig } from './types';
import { LandingPreview } from './components/views/LandingPreview';
import { DashboardPreview } from './components/views/DashboardPreview';
import { WebAppPreview } from './components/views/WebAppPreview';
import { MobilePreview } from './components/views/MobilePreview';
import { Layout, Monitor, Sidebar, Smartphone, Check, Copy, Palette, Info, ChevronDown, Layers } from 'lucide-react';
import clsx from 'clsx';

function App() {
  const [currentStyleId, setCurrentStyleId] = useState<string>(STYLES[0].id);
  const [currentVariantId, setCurrentVariantId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [copied, setCopied] = useState(false);

  // Reset variant when style changes
  useEffect(() => {
    setCurrentVariantId(null);
  }, [currentStyleId]);

  const baseTheme = STYLES.find(s => s.id === currentStyleId) || STYLES[0];
  
  // Compute final theme
  const activeVariant = baseTheme.variants?.find(v => v.id === currentVariantId);
  const currentTheme: ThemeConfig = {
      ...baseTheme,
      aiPrompt: activeVariant?.aiPrompt || baseTheme.aiPrompt,
      styles: {
          ...baseTheme.styles,
          ...(activeVariant?.styles || {})
      }
  };

  // Group styles by category
  const groupedStyles = STYLES.reduce((acc, style) => {
    if (!acc[style.category]) {
      acc[style.category] = [];
    }
    acc[style.category].push(style);
    return acc;
  }, {} as Record<string, ThemeConfig[]>);

  // Define category order
  const categoryOrder = [
    'Layout & Structure',
    'Color & Visual Style',
    'Typography',
    'Illustration & Visual Content',
    'Animation & Motion',
    'User Experience & Interaction'
  ];

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(currentTheme.aiPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderPreview = () => {
    switch (currentView) {
      case 'landing': return <LandingPreview theme={currentTheme} />;
      case 'dashboard': return <DashboardPreview theme={currentTheme} />;
      case 'webapp': return <WebAppPreview theme={currentTheme} />;
      case 'mobile': return <MobilePreview theme={currentTheme} />;
      default: return <LandingPreview theme={currentTheme} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans overflow-hidden">
      {/* Sidebar Controls */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 mb-1">
             <Palette className="fill-indigo-600" /> DesignCompass
          </div>
          <p className="text-xs text-gray-500">Explore modern UI aesthetics</p>
        </div>

        {/* Color Scheme Selector (If Variants Exist) */}
        {baseTheme.variants && baseTheme.variants.length > 0 && (
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Layers size={12} /> Color Scheme
                </h3>
                <div className="flex flex-wrap gap-2">
                    {baseTheme.variants.map((variant) => {
                        const isActive = currentVariantId === variant.id || (currentVariantId === null && variant.id === 'default');
                        return (
                            <button
                                key={variant.id}
                                onClick={() => setCurrentVariantId(variant.id === 'default' ? null : variant.id)}
                                className={clsx(
                                    "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                                    isActive
                                        ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                                )}
                            >
                                {variant.name}
                            </button>
                        );
                    })}
                </div>
            </div>
        )}

        {/* Style Selector */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar min-h-0">
          <div className="space-y-6">
            {categoryOrder.map((category) => (
              <div key={category}>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
                  {category}
                </h3>
                <div className="space-y-2">
                  {groupedStyles[category]?.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setCurrentStyleId(style.id)}
                      className={clsx(
                        "w-full text-left px-4 py-3 rounded-xl transition-all border-2",
                        currentStyleId === style.id
                          ? "bg-indigo-50 border-indigo-500 shadow-sm"
                          : "bg-white border-transparent hover:bg-gray-50 border-gray-100"
                      )}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={clsx("font-bold", currentStyleId === style.id ? "text-indigo-700" : "text-gray-700")}>
                          {style.name}
                        </span>
                        {currentStyleId === style.id && <Check size={16} className="text-indigo-600" />}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{style.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
          
        {/* Fixed Style Details Bottom Panel */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 shrink-0">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 pl-2">Style Details</h3>
          <div className="bg-white rounded-xl p-4 border border-gray-200 space-y-4 shadow-sm">
              <div>
                <h4 className="text-xs font-bold text-gray-700 mb-1 flex items-center gap-1"><Info size={12}/> Suitable For</h4>
                <div className="flex flex-wrap gap-1">
                  {currentTheme.suitableFor.map(t => (
                    <span key={t} className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full border border-gray-200">{t}</span>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold text-green-700 mb-1">Pros</h4>
                  <ul className="text-[10px] text-gray-600 list-disc list-inside">
                      {currentTheme.pros.map(p => <li key={p}>{p}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-red-700 mb-1">Cons</h4>
                  <ul className="text-[10px] text-gray-600 list-disc list-inside">
                      {currentTheme.cons.map(p => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </div>

              <button
                onClick={handleCopyPrompt}
                className="w-full mt-2 flex items-center justify-center gap-2 bg-gray-900 text-white py-2 rounded-lg text-xs font-bold hover:bg-black transition-colors active:scale-95"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied Prompt!" : "Copy AI Prompt"}
              </button>
          </div>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 flex flex-col relative bg-gray-100">
        {/* Toolbar */}
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
          <div className="flex bg-gray-100 p-1 rounded-lg overflow-x-auto no-scrollbar">
             {[
               { id: 'landing', icon: Layout, label: 'Landing' },
               { id: 'dashboard', icon: Monitor, label: 'Dashboard' },
               { id: 'webapp', icon: Sidebar, label: 'Web App' },
               { id: 'mobile', icon: Smartphone, label: 'Mobile' }
             ].map((view) => (
                <button
                  key={view.id}
                  onClick={() => setCurrentView(view.id as ViewType)}
                  className={clsx(
                    "px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap",
                    currentView === view.id
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  <view.icon size={16} />
                  <span className="hidden xl:inline">{view.label}</span>
                </button>
             ))}
          </div>
          <div className="text-sm text-gray-400 hidden md:block">
            Previewing: <span className="font-bold text-gray-700">{currentTheme.name}</span>
          </div>
        </div>

        {/* Dynamic Canvas */}
        <div className={clsx("flex-1 overflow-hidden relative transition-colors duration-500", currentTheme.styles.bgMain)}>
           {renderPreview()}
        </div>
      </main>
    </div>
  );
}

export default App;