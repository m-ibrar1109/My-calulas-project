import React, { useState } from 'react';
import { MathView } from './MathView';
import { exprToLatex } from '../utils/mathEngine';
import {
  Calculator,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Plus,
  Divide,
  SquareRadical,
  Superscript,
  BarChart2,
  Infinity as InfinityIcon,
  Pi
} from 'lucide-react';

interface InputBarProps {
  expr: string;
  setExpr: (val: string) => void;
  target: string;
  setTarget: (val: string) => void;
  type: 'two-sided' | 'left' | 'right';
  setType: (val: 'two-sided' | 'left' | 'right') => void;
  onSolve: () => void;
}

export const InputBar: React.FC<InputBarProps> = ({
  expr,
  setExpr,
  target,
  setTarget,
  type,
  setType,
  onSolve,
}) => {
  const insertSymbol = (snippet: string) => {
    setExpr(expr + snippet);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
          <Calculator className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Limit Expression Input</span>
        </h2>
        <span className="text-xs text-slate-500 font-mono">Natural Syntax & KaTeX Preview</span>
      </div>

      {/* Main Expression Input & Target Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Limit Notation Prefix */}
        <div className="lg:col-span-5 flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60">
          <span className="font-serif italic font-bold text-lg text-slate-700 dark:text-slate-300">lim</span>
          <div className="flex items-center space-x-1 text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>x</span>
            <span>→</span>
          </div>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g. 2, pi/2, Infinity"
            className="w-full bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Function f(x) Input */}
        <div className="lg:col-span-7 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-xs font-serif italic text-slate-400">
            f(x) =
          </div>
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            placeholder="e.g. (x^2 - 4) / (x - 2)"
            className="w-full bg-slate-50 dark:bg-slate-800/60 pl-16 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700/60 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Quick-Insert Math Toolbar */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-xs font-semibold text-slate-500 mr-1">Math Toolbar:</span>
        <button
          onClick={() => insertSymbol('( )')}
          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          ( )
        </button>
        <button
          onClick={() => insertSymbol(' / ')}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          <Divide className="w-3.5 h-3.5" />
          <span>Fraction</span>
        </button>
        <button
          onClick={() => insertSymbol('sqrt()')}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          <SquareRadical className="w-3.5 h-3.5" />
          <span>sqrt</span>
        </button>
        <button
          onClick={() => insertSymbol('^2')}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          <Superscript className="w-3.5 h-3.5" />
          <span>x²</span>
        </button>
        <button
          onClick={() => insertSymbol('abs()')}
          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          |x|
        </button>
        <button
          onClick={() => insertSymbol('sin()')}
          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          sin
        </button>
        <button
          onClick={() => insertSymbol('cos()')}
          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          cos
        </button>
        <button
          onClick={() => insertSymbol('ln()')}
          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          ln
        </button>
        <button
          onClick={() => setTarget('Infinity')}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono transition"
        >
          <InfinityIcon className="w-3.5 h-3.5" />
          <span>∞</span>
        </button>
      </div>

      {/* Direction Pill Controls & Solve Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        {/* Direction pills */}
        <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
          <button
            onClick={() => setType('two-sided')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              type === 'two-sided'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Two-Sided (→ a)
          </button>
          <button
            onClick={() => setType('left')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              type === 'left'
                ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Left-Hand (→ a⁻)
          </button>
          <button
            onClick={() => setType('right')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              type === 'right'
                ? 'bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Right-Hand (→ a⁺)
          </button>
        </div>

        {/* Solve Action Button */}
        <button
          onClick={onSolve}
          className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-md shadow-indigo-500/25 transition transform active:scale-95"
        >
          <Sparkles className="w-4 h-4" />
          <span>Solve & Visualize Limit</span>
        </button>
      </div>

      {/* Live KaTeX Preview Banner */}
      <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500">Live KaTeX Preview:</span>
        <div className="overflow-x-auto py-1">
          <MathView
            math={`\\lim_{x \\to ${target === 'Infinity' ? '\\infty' : target === '-Infinity' ? '-\\infty' : target}} \\left( ${exprToLatex(expr)} \\right)`}
          />
        </div>
      </div>
    </div>
  );
};
