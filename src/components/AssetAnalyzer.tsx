import React, { useState, useEffect } from 'react';
import { AssetAnalysis, Currency } from '../types';
import { BrokerGatewayModal } from './BrokerGatewayModal';
import {
  Sparkles,
  Search,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ShieldAlert,
  Compass,
  ExternalLink,
  Plus,
  Loader2,
  Zap,
  Target,
  BarChart2,
  ShoppingCart,
  Grid
} from 'lucide-react';

interface AssetAnalyzerProps {
  currency: Currency;
  onAddStockToPortfolio: (ticker: string, name: string, category: string, targetPrice: number) => void;
}

const PRESET_TICKERS = [
  { symbol: 'RELIANCE.NS', label: 'RELIANCE (NSE)', region: '🇮🇳 India' },
  { symbol: 'TCS.NS', label: 'TCS (NSE)', region: '🇮🇳 India' },
  { symbol: 'INFY.NS', label: 'INFOSYS (NSE)', region: '🇮🇳 India' },
  { symbol: 'HDFCBANK.NS', label: 'HDFC BANK (NSE)', region: '🇮🇳 India' },
  { symbol: 'NVDA', label: 'NVIDIA (NASDAQ)', region: '🇺🇸 US' },
  { symbol: 'AAPL', label: 'APPLE (NASDAQ)', region: '🇺🇸 US' },
  { symbol: 'TSLA', label: 'TESLA (NASDAQ)', region: '🇺🇸 US' },
  { symbol: 'BTC-USD', label: 'BITCOIN', region: '⚡ Crypto' },
  { symbol: 'SGB-GOLD', label: 'GOLD (INR)', region: '🪙 Gold' }
];

export const AssetAnalyzer: React.FC<AssetAnalyzerProps> = ({ currency, onAddStockToPortfolio }) => {
  const [tickerInput, setTickerInput] = useState<string>('RELIANCE.NS');
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<AssetAnalysis | null>(null);
  const [analysisSource, setAnalysisSource] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Broker Gateway Modal State
  const [isBrokerModalOpen, setIsBrokerModalOpen] = useState<boolean>(false);

  const fetchAnalysis = async (tickerToAnalyze: string) => {
    if (!tickerToAnalyze.trim()) return;
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticker: tickerToAnalyze, currency }),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const data = await res.json();
      if (data.analysis) {
        setAnalysis(data.analysis);
        setAnalysisSource(data.source || 'AI Intelligence');
      } else {
        throw new Error('No analysis payload returned');
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMsg('Failed to generate real-time AI report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalysis('RELIANCE.NS');
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAnalysis(tickerInput);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 60) return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    if (score >= 40) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'Low':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Low Risk</span>;
      case 'High':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">High Risk</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">Medium Risk</span>;
    }
  };

  const getValuationBadge = (status: string) => {
    switch (status) {
      case 'Undervalued':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Undervalued</span>;
      case 'Overvalued':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">Overvalued</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">Fair Value</span>;
    }
  };

  return (
    <div className="bg-[#1E293B]/80 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md space-y-6">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
            <span>AI Asset Intelligence & Stock Analyzer</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Bento Grid analysis for Indian & Global assets with direct Broker Order Execution
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSearchSubmit} className="flex items-center space-x-2">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={tickerInput}
              onChange={(e) => setTickerInput(e.target.value)}
              placeholder="e.g. RELIANCE, TCS, NVDA, AAPL, BTC..."
              className="w-full bg-slate-900/90 text-white placeholder-slate-500 text-xs font-mono rounded-xl pl-9 pr-3 py-2.5 border border-slate-700/80 focus:border-purple-500 focus:outline-none transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center space-x-1.5 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-purple-600/20 transition-all border border-purple-400/30 active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 text-yellow-300" />}
            <span>Analyze</span>
          </button>
        </form>
      </div>

      {/* Preset Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs scrollbar-none">
        <span className="text-slate-400 font-semibold text-[11px] whitespace-nowrap">Quick Select:</span>
        {PRESET_TICKERS.map((item) => (
          <button
            key={item.symbol}
            onClick={() => {
              setTickerInput(item.symbol);
              fetchAnalysis(item.symbol);
            }}
            className={`px-2.5 py-1 rounded-lg border font-mono text-[11px] whitespace-nowrap transition-all ${
              tickerInput === item.symbol
                ? 'bg-purple-600/30 text-purple-300 border-purple-500/60 shadow-sm'
                : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            <span className="mr-1">{item.region}</span>
            <span>{item.symbol}</span>
          </button>
        ))}
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="bg-rose-950/60 border border-rose-500/40 rounded-xl p-4 text-xs text-rose-300 flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Loading Skeleton State */}
      {loading && (
        <div className="py-16 text-center space-y-4">
          <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-300">Evaluating Market Data & Gemini 3.6 Financial Grounding...</p>
          <p className="text-xs text-slate-500">Calculating balance sheet fundamentals, Valuation ratios, Risk metrics & Price targets</p>
        </div>
      )}

      {/* Main Analysis Bento Grid Layout */}
      {!loading && analysis && (
        <div className="space-y-6 animate-fadeIn">
          {/* Top Bento Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Bento 1: Stock Identity & Live Price (Col span 4) */}
            <div className="md:col-span-4 bg-slate-900/90 rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-xs font-mono font-bold text-purple-400 bg-purple-950/80 px-2.5 py-0.5 rounded border border-purple-500/30">
                    {analysis.ticker}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">
                    {analysis.category}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white">{analysis.name}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Source: <span className="text-slate-300 font-mono">{analysisSource}</span>
                </p>
              </div>

              {/* BUY / Execute Broker Order CTA Button */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center space-x-2">
                <button
                  onClick={() => setIsBrokerModalOpen(true)}
                  className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all border border-emerald-400/30 flex items-center justify-center space-x-2 active:scale-95"
                >
                  <ShoppingCart className="w-4 h-4 text-emerald-200" />
                  <span>Execute Trade via Broker</span>
                </button>

                <button
                  onClick={() =>
                    onAddStockToPortfolio(
                      analysis.ticker,
                      analysis.name,
                      analysis.category || 'Stocks',
                      analysis.targetPriceRange.mid || 100
                    )
                  }
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-700 transition-all"
                  title="Track in Portfolio"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bento 2: Fundamental Score (Col span 3) */}
            <div className="md:col-span-3 bg-slate-900/90 rounded-2xl p-5 border border-slate-800 flex flex-col justify-between items-center text-center">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Fundamental Health</span>
              <div className={`my-2 px-5 py-2 rounded-2xl border text-3xl font-extrabold ${getScoreColor(analysis.fundamentalScore)}`}>
                {analysis.fundamentalScore} <span className="text-sm font-normal text-slate-400">/ 100</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Institutional Quality Rating</span>
            </div>

            {/* Bento 3: Risk & Valuation Badges (Col span 2) */}
            <div className="md:col-span-2 bg-slate-900/90 rounded-2xl p-5 border border-slate-800 flex flex-col justify-center space-y-3">
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Risk Level</span>
                {getRiskBadge(analysis.riskLevel)}
              </div>
              <div className="flex flex-col space-y-1 pt-2 border-t border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Valuation Status</span>
                {getValuationBadge(analysis.valuationStatus)}
              </div>
            </div>

            {/* Bento 4: 12M Target Price Range (Col span 3) */}
            <div className="md:col-span-3 bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-900 rounded-2xl p-5 border border-purple-500/30 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase block">12-Month Target Price</span>
                <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
                  {analysis.targetPriceRange.currency === 'INR' ? '₹' : '$'}
                  {analysis.targetPriceRange.mid?.toLocaleString()}
                </div>
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-3 pt-2 border-t border-purple-500/20">
                Low: {analysis.targetPriceRange.currency === 'INR' ? '₹' : '$'}{analysis.targetPriceRange.low} • High: {analysis.targetPriceRange.currency === 'INR' ? '₹' : '$'}{analysis.targetPriceRange.high}
              </div>
            </div>
          </div>

          {/* AI Summary Bento Card */}
          <div className="bg-slate-900/70 rounded-2xl p-5 border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Compass className="w-4 h-4 text-purple-400" />
              <span>AI Analyst Thesis & Executive Summary</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">{analysis.aiSummary}</p>
          </div>

          {/* Key Financial Ratios Bento Grid */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <Grid className="w-4 h-4 text-blue-400" />
              <span>Financial Ratios & Market Multiples</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs font-mono">
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[10px] text-slate-400 block mb-0.5">P/E Ratio</span>
                <span className="text-base font-extrabold text-white">{analysis.keyRatios?.peRatio || 'N/A'}</span>
              </div>
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[10px] text-slate-400 block mb-0.5">Market Cap</span>
                <span className="text-base font-extrabold text-white">{analysis.keyRatios?.marketCap || 'N/A'}</span>
              </div>
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[10px] text-slate-400 block mb-0.5">Dividend Yield</span>
                <span className="text-base font-extrabold text-emerald-400">{analysis.keyRatios?.dividendYield || 'N/A'}</span>
              </div>
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[10px] text-slate-400 block mb-0.5">Market Beta</span>
                <span className="text-base font-extrabold text-white">{analysis.keyRatios?.beta || '1.0'}</span>
              </div>
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[10px] text-slate-400 block mb-0.5">P/B Ratio</span>
                <span className="text-base font-extrabold text-white">{analysis.keyRatios?.pbRatio || 'N/A'}</span>
              </div>
              <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
                <span className="text-[10px] text-slate-400 block mb-0.5">52W Range</span>
                <span className="text-xs font-extrabold text-slate-300">{analysis.keyRatios?.fiftyTwoWeekRange || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses Bento Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Key Strengths */}
            <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Investment Catalyst Strengths</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {analysis.strengths?.map((st, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Weaknesses / Risks */}
            <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span>Key Risks & Sensitivities</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {analysis.weaknesses?.map((wk, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Short-Term vs Long-Term Bento Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <TrendingUp className="w-4 h-4" />
                <span>Short-Term Outlook (1-3 Months)</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">{analysis.shortTermOutlook}</p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <Target className="w-4 h-4" />
                <span>Long-Term Growth Thesis (1-3 Years)</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">{analysis.longTermOutlook}</p>
            </div>
          </div>

          {/* Grounding Sources */}
          {analysis.groundingSources && analysis.groundingSources.length > 0 && (
            <div className="pt-3 border-t border-slate-800 text-xs">
              <span className="text-slate-400 font-semibold block mb-1.5">Grounding Data Citations:</span>
              <div className="flex flex-wrap gap-2">
                {analysis.groundingSources.map((src, idx) => (
                  <a
                    key={idx}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-1 px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 transition-all text-[11px]"
                  >
                    <span className="truncate max-w-xs">{src.title}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Broker Gateway Modal */}
      {analysis && (
        <BrokerGatewayModal
          isOpen={isBrokerModalOpen}
          onClose={() => setIsBrokerModalOpen(false)}
          asset={{
            ticker: analysis.ticker,
            name: analysis.name,
            price: analysis.targetPriceRange.mid || 1000,
            currency: analysis.targetPriceRange.currency || 'INR',
          }}
        />
      )}
    </div>
  );
};
