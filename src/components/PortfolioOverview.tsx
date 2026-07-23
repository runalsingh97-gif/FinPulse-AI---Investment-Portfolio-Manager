import React, { useState } from 'react';
import { PortfolioItem, Currency, HistoricalGrowthData } from '../types';
import { USD_TO_INR, HISTORICAL_GROWTH_DATA } from '../data/mockPortfolio';
import {
  TrendingUp,
  TrendingDown,
  PieChart as PieIcon,
  BarChart3,
  DollarSign,
  IndianRupee,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';

interface PortfolioOverviewProps {
  portfolio: PortfolioItem[];
  currency: Currency;
  onOpenAddModal: () => void;
  onOpenAIAnalyzer: () => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Stocks: '#3B82F6',       // Blue
  'Mutual Funds': '#10B981', // Emerald
  Crypto: '#F59E0B',      // Amber
  Gold: '#EAB308',        // Gold Yellow
  'Real Estate': '#8B5CF6' // Purple
};

export const PortfolioOverview: React.FC<PortfolioOverviewProps> = ({
  portfolio,
  currency,
  onOpenAddModal,
  onOpenAIAnalyzer
}) => {
  const [timeframe, setTimeframe] = useState<'6M' | '1Y' | 'ALL'>('6M');
  const [selectedBenchmark, setSelectedBenchmark] = useState<'NIFTY' | 'SP500'>('NIFTY');

  const symbol = currency === 'INR' ? '₹' : '$';

  // Helper to convert item value to target display currency
  const getConvertedValue = (amount: number, itemCurrency: Currency): number => {
    if (itemCurrency === currency) return amount;
    if (currency === 'INR' && itemCurrency === 'USD') return amount * USD_TO_INR;
    if (currency === 'USD' && itemCurrency === 'INR') return amount / USD_TO_INR;
    return amount;
  };

  // Portfolio Totals
  let totalInvested = 0;
  let totalCurrent = 0;
  let total24hChange = 0;

  const categoryTotals: Record<string, number> = {
    Stocks: 0,
    'Mutual Funds': 0,
    Crypto: 0,
    Gold: 0,
    'Real Estate': 0,
  };

  portfolio.forEach((item) => {
    const investedInBase = item.buyPrice * item.quantity;
    const currentInBase = item.currentPrice * item.quantity;

    const investedConverted = getConvertedValue(investedInBase, item.currency);
    const currentConverted = getConvertedValue(currentInBase, item.currency);

    totalInvested += investedConverted;
    totalCurrent += currentConverted;

    const dayChangePct = item.dayChangePercent || 0;
    const itemDayProfit = (currentConverted * dayChangePct) / 100;
    total24hChange += itemDayProfit;

    const cat = item.category || 'Stocks';
    categoryTotals[cat] = (categoryTotals[cat] || 0) + currentConverted;
  });

  const overallPnL = totalCurrent - totalInvested;
  const overallRoiPercent = totalInvested > 0 ? (overallPnL / totalInvested) * 100 : 0;
  const dayChangePctOverall = totalCurrent > 0 ? (total24hChange / totalCurrent) * 100 : 0;

  // Donut Chart Data
  const pieData = Object.keys(categoryTotals)
    .filter((cat) => categoryTotals[cat] > 0)
    .map((cat) => ({
      name: cat,
      value: categoryTotals[cat],
      percentage: totalCurrent > 0 ? ((categoryTotals[cat] / totalCurrent) * 100).toFixed(1) : '0',
    }));

  // Historical Growth Chart Data scaled to chosen currency
  const formattedGrowthData = HISTORICAL_GROWTH_DATA.map((d) => {
    const scaleFactor = currency === 'USD' ? 1 / USD_TO_INR : 1;
    return {
      month: d.month,
      Portfolio: Math.round(d.portfolioValue * scaleFactor),
      Nifty50: Math.round(d.benchmarkNifty * scaleFactor),
      SP500: Math.round(d.benchmarkSP500 * scaleFactor),
    };
  });

  const formatCurrencyValue = (val: number) => {
    if (currency === 'INR') {
      if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
      if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
      return `₹${val.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    } else {
      if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
      if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
      return `$${val.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    }
  };

  return (
    <div className="space-y-6">
      {/* 4 Primary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Current Portfolio Value */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden backdrop-blur-sm group hover:border-blue-500/40 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
            <span>Current Portfolio Value</span>
            <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
              {currency === 'INR' ? <IndianRupee className="w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {formatCurrencyValue(totalCurrent)}
          </div>
          <div className="mt-2 flex items-center text-xs font-semibold text-slate-400">
            <span>Invested:</span>
            <span className="ml-1 text-slate-200">{formatCurrencyValue(totalInvested)}</span>
          </div>
        </div>

        {/* Card 2: Overall Profit & Loss */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden backdrop-blur-sm group hover:border-emerald-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
            <span>Overall P&L</span>
            <div className={`p-2 rounded-xl ${overallPnL >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
              {overallPnL >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${overallPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {overallPnL >= 0 ? '+' : ''}{formatCurrencyValue(overallPnL)}
          </div>
          <div className="mt-2 flex items-center space-x-1.5">
            <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${overallPnL >= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
              {overallPnL >= 0 ? '▲' : '▼'} {overallRoiPercent.toFixed(2)}% ROI
            </span>
          </div>
        </div>

        {/* Card 3: 24h Today Change */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden backdrop-blur-sm group hover:border-indigo-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
            <span>Today's Gain/Loss (24h)</span>
            <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${total24hChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {total24hChange >= 0 ? '+' : ''}{formatCurrencyValue(total24hChange)}
          </div>
          <div className="mt-2 flex items-center text-xs text-slate-400">
            <span className={`font-semibold ${dayChangePctOverall >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {dayChangePctOverall >= 0 ? '+' : ''}{dayChangePctOverall.toFixed(2)}%
            </span>
            <span className="ml-1 text-slate-500">vs yesterday market close</span>
          </div>
        </div>

        {/* Card 4: AI Risk & Alpha Score */}
        <div className="bg-[#1E293B]/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden backdrop-blur-sm group hover:border-purple-500/40 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
            <span>Portfolio Health & Alpha</span>
            <div className="p-2 bg-purple-500/10 rounded-xl text-purple-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-white">86</span>
            <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Optimal Diversified
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
            <span>Alpha vs Nifty: <strong className="text-emerald-400">+4.2%</strong></span>
            <button
              onClick={onOpenAIAnalyzer}
              className="text-purple-400 hover:text-purple-300 font-medium underline flex items-center"
            >
              Run Audit
            </button>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Portfolio Growth & Benchmark Comparison Chart (2 Cols) */}
        <div className="lg:col-span-2 bg-[#1E293B]/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
            <div>
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <span>Portfolio Performance vs Benchmark</span>
              </h3>
              <p className="text-xs text-slate-400">Historical growth comparison against major index benchmarks</p>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              {/* Benchmark Switch */}
              <div className="bg-slate-900/80 p-1 rounded-lg border border-slate-800 flex items-center">
                <button
                  onClick={() => setSelectedBenchmark('NIFTY')}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                    selectedBenchmark === 'NIFTY' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🇮🇳 Nifty 50
                </button>
                <button
                  onClick={() => setSelectedBenchmark('SP500')}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                    selectedBenchmark === 'SP500' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🇺🇸 S&P 500
                </button>
              </div>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formattedGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorBenchmark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => (currency === 'INR' ? `₹${(val / 100000).toFixed(1)}L` : `$${(val / 1000).toFixed(0)}k`)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                  }}
                  formatter={(val: number) => [
                    `${symbol}${val.toLocaleString('en-US')}`,
                    '',
                  ]}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area
                  type="monotone"
                  dataKey="Portfolio"
                  name="My Portfolio"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorPortfolio)"
                />
                <Area
                  type="monotone"
                  dataKey={selectedBenchmark === 'NIFTY' ? 'Nifty50' : 'SP500'}
                  name={selectedBenchmark === 'NIFTY' ? 'Nifty 50 Benchmark' : 'S&P 500 Benchmark'}
                  stroke="#10B981"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#colorBenchmark)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Asset Allocation Donut Chart (1 Col) */}
        <div className="bg-[#1E293B]/80 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <PieIcon className="w-5 h-5 text-emerald-400" />
                <span>Asset Breakdown</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">{pieData.length} Asset Classes</span>
            </div>

            <div className="h-56 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#64748B'} stroke="#0F172A" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderColor: '#334155',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '12px',
                    }}
                    formatter={(val: number, name: string) => [
                      `${symbol}${val.toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Donut Title */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total</span>
                <span className="text-sm font-extrabold text-white">
                  {formatCurrencyValue(totalCurrent)}
                </span>
              </div>
            </div>
          </div>

          {/* Allocation Legend List */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[item.name] || '#64748B' }}
                  />
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <div className="flex items-center space-x-2 font-mono">
                  <span className="text-slate-400">{item.percentage}%</span>
                  <span className="text-white font-semibold">{formatCurrencyValue(item.value)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
