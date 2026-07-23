import React from 'react';
import { Currency } from '../types';
import { Trophy, TrendingUp, Award, Zap, ShieldCheck } from 'lucide-react';

interface BenchmarkComparisonProps {
  currency: Currency;
}

export const BenchmarkComparison: React.FC<BenchmarkComparisonProps> = ({ currency }) => {
  return (
    <div className="bg-[#1E293B]/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Benchmark Comparison & Risk Ratios</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Alpha generation & Sharpe ratio vs Nifty 50 and S&P 500</p>
        </div>
        <span className="px-2.5 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded-full text-xs font-bold">
          Outperforming
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
        {/* Alpha Generated */}
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 font-sans block text-[11px]">Alpha Generated (vs Nifty)</span>
          <div className="text-2xl font-extrabold text-emerald-400 flex items-center space-x-1">
            <TrendingUp className="w-5 h-5" />
            <span>+4.25%</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">Excess return above benchmark index</p>
        </div>

        {/* Portfolio Beta */}
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 font-sans block text-[11px]">Portfolio Beta</span>
          <div className="text-2xl font-extrabold text-white flex items-center space-x-1">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <span>0.88</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">Lower volatility than broad market</p>
        </div>

        {/* Sharpe Ratio */}
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 font-sans block text-[11px]">Sharpe Ratio</span>
          <div className="text-2xl font-extrabold text-indigo-400 flex items-center space-x-1">
            <Award className="w-5 h-5 text-indigo-400" />
            <span>1.82</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">High risk-adjusted efficiency</p>
        </div>

        {/* Max Drawdown */}
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-400 font-sans block text-[11px]">Max Drawdown (1Y)</span>
          <div className="text-2xl font-extrabold text-emerald-400 flex items-center space-x-1">
            <Zap className="w-5 h-5 text-amber-400" />
            <span>-6.4%</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">vs Nifty -11.2% market correction</p>
        </div>
      </div>
    </div>
  );
};
