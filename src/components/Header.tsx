import React from 'react';
import { Currency, MarketIndex } from '../types';
import { TrendingUp, TrendingDown, DollarSign, IndianRupee, Plus, RefreshCw, Sparkles, Activity } from 'lucide-react';

interface HeaderProps {
  currency: Currency;
  onToggleCurrency: (c: Currency) => void;
  marketIndices: MarketIndex[];
  onOpenAddModal: () => void;
  onOpenAIAnalyzer: () => void;
  isRefreshing?: boolean;
  onRefreshData?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currency,
  onToggleCurrency,
  marketIndices,
  onOpenAddModal,
  onOpenAIAnalyzer,
  isRefreshing = false,
  onRefreshData,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      {/* Top Banner Ticker */}
      <div className="bg-[#0B132B]/80 border-b border-slate-800/80 px-4 py-1.5 overflow-x-auto text-xs font-mono scrollbar-none">
        <div className="flex items-center space-x-6 min-w-max mx-auto max-w-7xl">
          <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold pr-2 border-r border-slate-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>MARKETS LIVE</span>
          </div>

          {marketIndices.map((idx) => {
            const isPositive = idx.change >= 0;
            return (
              <div key={idx.symbol} className="flex items-center space-x-2">
                <span className="text-slate-400 font-medium">{idx.flag} {idx.name}:</span>
                <span className="text-slate-200 font-bold">
                  {idx.currency === 'INR' ? '₹' : '$'}
                  {idx.value.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </span>
                <span className={`flex items-center font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isPositive ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {isPositive ? '+' : ''}{idx.changePercent}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 p-0.5 shadow-lg shadow-blue-500/20">
            <div className="w-full h-full bg-[#0F172A] rounded-[10px] flex items-center justify-center">
              <Activity className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight">
                FinPulse <span className="text-emerald-400">AI</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-500/30 rounded-full uppercase">
                Global & India
              </span>
            </div>
            <p className="text-xs text-slate-400">Smart Portfolio & Market Intelligence</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* Currency Toggle */}
          <div className="bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 flex items-center text-xs">
            <button
              onClick={() => onToggleCurrency('INR')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                currency === 'INR'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <IndianRupee className="w-3 h-3" />
              <span>INR (₹)</span>
            </button>
            <button
              onClick={() => onToggleCurrency('USD')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                currency === 'USD'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <DollarSign className="w-3 h-3" />
              <span>USD ($)</span>
            </button>
          </div>

          {/* AI Stock Analyzer Quick Trigger */}
          <button
            onClick={onOpenAIAnalyzer}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold rounded-lg shadow-md transition-all border border-purple-400/30 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span>AI Asset Analyzer</span>
          </button>

          {/* Refresh Button */}
          {onRefreshData && (
            <button
              onClick={onRefreshData}
              disabled={isRefreshing}
              className="p-2 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 rounded-lg border border-slate-700/60 transition-all"
              title="Refresh Market Prices"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-400' : ''}`} />
            </button>
          )}

          {/* Add Asset Button */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-lg shadow-emerald-600/20 transition-all border border-emerald-400/30 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Asset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
