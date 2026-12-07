import React from 'react';
import { LimitResult } from '../utils/mathEngine';
import { MathView } from './MathView';
import { Table, ArrowRight } from 'lucide-react';

interface NumericalTableProps {
  result: LimitResult;
}

export const NumericalTable: React.FC<NumericalTableProps> = ({ result }) => {
  const isAtInfinity = result.target === 'Infinity' || result.target === '-Infinity';
  const targetVal = typeof result.target === 'number' ? result.target : 0;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Table className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>Numerical Proximity Table</span>
        </h3>
        <span className="text-xs text-slate-500 font-mono">
          {isAtInfinity ? 'Evaluating as x -> ±∞' : `Approaching x = ${targetVal}`}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              <th className="py-2.5 px-3 font-semibold">Direction / Point</th>
              <th className="py-2.5 px-3 font-semibold">Input ($x$)</th>
              <th className="py-2.5 px-3 font-semibold">Output ($f(x)$)</th>
              <th className="py-2.5 px-3 font-semibold text-right">Convergence Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs font-mono">
            {result.tableRows.map((row, idx) => {
              const isLeft = row.direction === 'left';
              return (
                <tr
                  key={idx}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition ${
                    isLeft ? 'bg-amber-50/30 dark:bg-amber-950/10' : row.direction === 'right' ? 'bg-cyan-50/30 dark:bg-cyan-950/10' : ''
                  }`}
                >
                  <td className="py-3 px-3">
                    <span className={`inline-flex items-center space-x-1.5 px-2 py-0.5 rounded text-[11px] font-sans font-medium ${
                      isLeft
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        : row.direction === 'right'
                        ? 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300'
                        : 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        isLeft ? 'bg-amber-500' : row.direction === 'right' ? 'bg-cyan-500' : 'bg-indigo-500'
                      }`}></span>
                      <span>{isLeft ? 'Left approach' : row.direction === 'right' ? 'Right approach' : 'Infinity growth'}</span>
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                    {row.x}
                  </td>
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                    {String(row.fx)}
                  </td>
                  <td className="py-3 px-3 text-right text-slate-400">
                    <ArrowRight className="w-3.5 h-3.5 inline text-indigo-500" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
        * The numerical table confirms function convergence as values of $x$ approach the target limit from both sides.
      </p>
    </div>
  );
};
