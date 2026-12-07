import React from 'react';
import { LimitResult } from '../utils/mathEngine';
import { MathView } from './MathView';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  TrendingUp,
  Split,
  Activity,
  Zap,
  BookOpen
} from 'lucide-react';

interface ProofPanelProps {
  result: LimitResult;
  showLHospitals: boolean;
  onToggleLHospitals: (val: boolean) => void;
}

export const ProofPanel: React.FC<ProofPanelProps> = ({
  result,
  showLHospitals,
  onToggleLHospitals,
}) => {
  // Classification badge config
  const getClassificationBadge = (cls: LimitResult['behaviorClassification']) => {
    switch (cls) {
      case 'Continuous':
        return { color: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800', icon: CheckCircle2 };
      case 'Removable Discontinuity (Hole)':
        return { color: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800', icon: Activity };
      case 'Jump Discontinuity':
        return { color: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800', icon: Split };
      case 'Infinite Discontinuity':
        return { color: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800', icon: AlertTriangle };
      case 'Horizontal Asymptote':
        return { color: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800', icon: TrendingUp };
      default:
        return { color: 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700', icon: HelpCircle };
    }
  };

  const badgeInfo = getClassificationBadge(result.behaviorClassification);
  const BadgeIcon = badgeInfo.icon;

  const formatLimitVal = (val: number | 'Infinity' | '-Infinity' | 'DNE') => {
    if (val === 'Infinity') return '\\infty';
    if (val === '-Infinity') return '-\\infty';
    if (val === 'DNE') return '\\text{DNE}';
    return String(val);
  };

  const targetStr = result.target === 'Infinity' ? '\\infty' : result.target === '-Infinity' ? '-\\infty' : String(result.target);
  const targetLeftStr = result.target === 'Infinity' ? '\\infty' : result.target === '-Infinity' ? '-\\infty' : `${result.target}^-`;
  const targetRightStr = result.target === 'Infinity' ? '\\infty' : result.target === '-Infinity' ? '-\\infty' : `${result.target}^+`;

  return (
    <div className="space-y-6">
      {/* 1. Summary Result Cards */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Zap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Limit Solution & Analysis</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Calculated using symbolic reduction and numerical limits</p>
          </div>
          <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${badgeInfo.color}`}>
            <BadgeIcon className="w-4 h-4" />
            <span>{result.behaviorClassification}</span>
          </div>
        </div>

        {/* Limit Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Left-Hand Limit */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1 flex items-center justify-between">
              <span>Left-Hand Limit</span>
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            </div>
            <div className="py-2 text-center">
              <MathView math={`\\lim_{x \\to ${targetLeftStr}} f(x) = ${formatLimitVal(result.leftLimit)}`} />
            </div>
          </div>

          {/* Right-Hand Limit */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1 flex items-center justify-between">
              <span>Right-Hand Limit</span>
              <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            </div>
            <div className="py-2 text-center">
              <MathView math={`\\lim_{x \\to ${targetRightStr}} f(x) = ${formatLimitVal(result.rightLimit)}`} />
            </div>
          </div>

          {/* Two-Sided Limit */}
          <div className={`rounded-xl p-4 border flex flex-col justify-between ${
            result.twoSidedLimit === 'DNE'
              ? 'bg-rose-50/50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
              : 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800'
          }`}>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1 flex items-center justify-between">
              <span>Two-Sided Limit</span>
              <span className={`w-2 h-2 rounded-full ${result.twoSidedLimit === 'DNE' ? 'bg-rose-500' : 'bg-indigo-500'}`}></span>
            </div>
            <div className="py-2 text-center">
              <MathView math={`\\lim_{x \\to ${targetStr}} f(x) = ${formatLimitVal(result.twoSidedLimit)}`} />
            </div>
          </div>
        </div>

        {/* DNE Explanation Alert if applicable */}
        {result.twoSidedLimit === 'DNE' && (
          <div className="bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/80 rounded-xl p-4 flex items-start space-x-3 text-rose-900 dark:text-rose-200 text-xs">
            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block mb-0.5">Limit Does Not Exist (DNE)</span>
              <span>{result.dneReason || 'The left-hand limit and right-hand limit do not agree at the target point.'}</span>
            </div>
          </div>
        )}

        {/* Indeterminate Form Alert Banner */}
        {result.indeterminateForm && (
          <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/80 rounded-xl p-4 flex items-start space-x-3 text-amber-900 dark:text-amber-200 text-xs">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-bold">Indeterminate Form: {result.indeterminateForm}</span>
                <span className="bg-amber-200/60 dark:bg-amber-800/60 px-2 py-0.5 rounded text-[11px] font-mono">
                  {result.algebraicStrategy}
                </span>
              </div>
              <p className="text-amber-700 dark:text-amber-300 leading-relaxed">
                Direct substitution yields an undefined indeterminate form. The solver successfully applied algebraic transformation or cancellation to resolve the limit.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2. Step-by-Step Algebraic Derivation */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Step-by-Step Algebraic Proof</span>
          </h3>
          {result.lHopitalSteps && (
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-500">L'Hôpital's Rule</span>
              <button
                onClick={() => onToggleLHospitals(!showLHospitals)}
                className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  showLHospitals ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    showLHospitals ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* Regular Steps */}
        <div className="space-y-4">
          {result.steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {step.title}
                </span>
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[11px] font-bold">
                  {idx + 1}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.description}
              </p>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-center overflow-x-auto">
                <MathView math={step.latex} display={true} />
              </div>
            </div>
          ))}

          {/* L'Hôpital's Alternative Steps */}
          {showLHospitals && result.lHopitalSteps && (
            <div className="mt-6 pt-6 border-t border-dashed border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-semibold text-xs">
                <Zap className="w-4 h-4" />
                <span>Alternative Derivation via L'Hôpital's Rule</span>
              </div>
              {result.lHopitalSteps.map((lStep, idx) => (
                <div key={idx} className="bg-indigo-50/50 dark:bg-indigo-950/30 rounded-xl p-4 border border-indigo-200 dark:border-indigo-800/60 space-y-2">
                  <span className="font-semibold text-xs text-indigo-700 dark:text-indigo-300">
                    {lStep.title}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lStep.description}
                  </p>
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-indigo-100 dark:border-indigo-900 text-center overflow-x-auto">
                    <MathView math={lStep.latex} display={true} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
