import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputBar } from './components/InputBar';
import { ProofPanel } from './components/ProofPanel';
import { InteractiveGraph } from './components/InteractiveGraph';
import { NumericalTable } from './components/NumericalTable';
import { PresetExample, PRESET_EXAMPLES } from './data/presets';
import { solveLimit, LimitResult } from './utils/mathEngine';
import { Calculator, Sparkles, BookOpen, Compass, Github } from 'lucide-react';

export function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [expr, setExpr] = useState('(x^2 - 4) / (x - 2)');
  const [target, setTarget] = useState('2');
  const [type, setType] = useState<'two-sided' | 'left' | 'right'>('two-sided');
  const [hSlider, setHSlider] = useState(0.1);
  const [showLHospitals, setShowLHospitals] = useState(false);
  const [limitResult, setLimitResult] = useState<LimitResult>(() => solveLimit('(x^2 - 4) / (x - 2)', '2', 'two-sided'));

  // Toggle dark mode class on root body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSolve = () => {
    try {
      const res = solveLimit(expr, target, type);
      setLimitResult(res);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectPreset = (preset: PresetExample) => {
    setExpr(preset.expr);
    setTarget(preset.target);
    setType(preset.type);
    const res = solveLimit(preset.expr, preset.target, preset.type);
    setLimitResult(res);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onSelectPreset={handleSelectPreset}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Expression Input Bar */}
        <InputBar
          expr={expr}
          setExpr={setExpr}
          target={target}
          setTarget={setTarget}
          type={type}
          setType={setType}
          onSolve={handleSolve}
        />

        {/* Two-Column Desktop Academic Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Step-by-Step Algebraic Proof & Results */}
          <div className="lg:col-span-6 space-y-6">
            <ProofPanel
              result={limitResult}
              showLHospitals={showLHospitals}
              onToggleLHospitals={setShowLHospitals}
            />
          </div>

          {/* Right Column: Interactive Graph + Approach Slider + Numerical Proximity Table */}
          <div className="lg:col-span-6 space-y-6">
            <InteractiveGraph
              expr={expr}
              target={limitResult.target}
              hSlider={hSlider}
              onHSliderChange={setHSlider}
            />
            <NumericalTable
              result={limitResult}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900 dark:text-white">LimitLab</span>
            <span>— Advanced Single-Variable Calculus Engine</span>
          </div>
          <p>Designed with mathematical rigor, KaTeX rendering, and visual intuition for calculus students.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
