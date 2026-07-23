import React, { useState } from 'react';
import { PortfolioItem, Currency, AssetCategory } from '../types';
import { USD_TO_INR } from '../data/mockPortfolio';
import { BrokerGatewayModal } from './BrokerGatewayModal';
import {
  Search,
  Plus,
  Trash2,
  Edit2,
  TrendingUp,
  TrendingDown,
  Filter,
  ArrowUpDown,
  MoreVertical,
  ExternalLink,
  Layers,
  Sparkles,
  ShoppingCart
} from 'lucide-react';

interface PortfolioTrackerProps {
  portfolio: PortfolioItem[];
  currency: Currency;
  onOpenAddModal: (itemToEdit?: PortfolioItem) => void;
  onDeleteAsset: (id: string) => void;
  onAnalyzeTicker: (ticker: string) => void;
}

export const PortfolioTracker: React.FC<PortfolioTrackerProps> = ({
  portfolio,
  currency,
  onOpenAddModal,
  onDeleteAsset,
  onAnalyzeTicker,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'value' | 'pnl' | 'name' | 'change'>('value');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Broker Modal state
  const [brokerModalAsset, setBrokerModalAsset] = useState<PortfolioItem | null>(null);

  const symbol = currency === 'INR' ? '₹' : '$';

  const getConvertedValue = (amount: number, itemCurrency: Currency): number => {
    if (itemCurrency === currency) return amount;
    if (currency === 'INR' && itemCurrency === 'USD') return amount * USD_TO_INR;
    if (currency === 'USD' && itemCurrency === 'INR') return amount / USD_TO_INR;
    return amount;
  };

  // Filter & Sort
  const filteredAssets = portfolio
    .filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.ticker.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      const aInvestedConverted = getConvertedValue(a.buyPrice * a.quantity, a.currency);
      const aCurrentConverted = getConvertedValue(a.currentPrice * a.quantity, a.currency);
      const aPnL = aCurrentConverted - aInvestedConverted;

      const bInvestedConverted = getConvertedValue(b.buyPrice * b.quantity, b.currency);
      const bCurrentConverted = getConvertedValue(b.currentPrice * b.quantity, b.currency);
      const bPnL = bCurrentConverted - bInvestedConverted;

      let comparison = 0;
      if (sortBy === 'value') comparison = bCurrentConverted - aCurrentConverted;
      else if (sortBy === 'pnl') comparison = bPnL - aPnL;
      else if (sortBy === 'name') comparison = a.name.localeCompare(b.name);
      else if (sortBy === 'change') comparison = (b.dayChangePercent || 0) - (a.dayChangePercent || 0);

      return sortOrder === 'desc' ? comparison : -comparison;
    });

  const categories = ['ALL', 'Stocks', 'Mutual Funds', 'Crypto', 'Gold', 'Real Estate'];

  return (
    <div className="bg-[#1E293B]/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-6">
      {/* Title & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-blue-400" />
            <span>Holdings & Asset Logger</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage your positions, track buy targets, and execute trade orders via integrated brokers
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search holding ticker or name..."
              className="w-full bg-slate-900/90 text-white placeholder-slate-500 text-xs rounded-xl pl-9 pr-3 py-2 border border-slate-700/80 focus:border-blue-500 focus:outline-none transition-all"
            />
          </div>

          {/* Add Asset Button */}
          <button
            onClick={() => onOpenAddModal()}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Position</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs scrollbar-none border-b border-slate-800/80">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/90 text-slate-400 uppercase font-mono border-b border-slate-800">
            <tr>
              <th className="py-3 px-4 font-semibold">Asset / Ticker</th>
              <th className="py-3 px-4 font-semibold">Category</th>
              <th className="py-3 px-4 font-semibold text-right">Avg Buy Price</th>
              <th className="py-3 px-4 font-semibold text-right">Current Price</th>
              <th className="py-3 px-4 font-semibold text-right">Quantity</th>
              <th
                onClick={() => {
                  setSortBy('value');
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                }}
                className="py-3 px-4 font-semibold text-right cursor-pointer hover:text-white"
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>Current Value</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>
              <th
                onClick={() => {
                  setSortBy('pnl');
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                }}
                className="py-3 px-4 font-semibold text-right cursor-pointer hover:text-white"
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>P&L (ROI)</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>
              <th className="py-3 px-4 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filteredAssets.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-slate-500 font-mono">
                  No assets matching search query
                </td>
              </tr>
            ) : (
              filteredAssets.map((item) => {
                const investedConverted = getConvertedValue(item.buyPrice * item.quantity, item.currency);
                const currentConverted = getConvertedValue(item.currentPrice * item.quantity, item.currency);
                const pnl = currentConverted - investedConverted;
                const roiPct = investedConverted > 0 ? (pnl / investedConverted) * 100 : 0;
                const buyConverted = getConvertedValue(item.buyPrice, item.currency);
                const currConverted = getConvertedValue(item.currentPrice, item.currency);

                const isPositive = pnl >= 0;

                return (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-all group">
                    {/* Ticker & Name */}
                    <td className="py-3.5 px-4 font-medium">
                      <div className="flex items-center space-x-2">
                        <div>
                          <div className="font-bold text-white flex items-center space-x-1.5">
                            <span>{item.name}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                              {item.ticker}
                            </span>
                          </div>
                          {item.notes && (
                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{item.notes}</p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700/60">
                        {item.category}
                      </span>
                    </td>

                    {/* Buy Price */}
                    <td className="py-3.5 px-4 text-right font-mono font-medium text-slate-300">
                      {symbol}{buyConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                    </td>

                    {/* Current Price */}
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-white">
                      {symbol}{currConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                    </td>

                    {/* Quantity */}
                    <td className="py-3.5 px-4 text-right font-mono text-slate-300 font-medium">
                      {item.quantity.toLocaleString('en-US')}
                    </td>

                    {/* Current Value */}
                    <td className="py-3.5 px-4 text-right font-mono font-extrabold text-white">
                      {symbol}{currentConverted.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </td>

                    {/* P&L */}
                    <td className="py-3.5 px-4 text-right font-mono font-bold">
                      <div className={`flex items-center justify-end space-x-1 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        <span>{isPositive ? '+' : ''}{symbol}{Math.abs(pnl).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                      </div>
                      <span className={`text-[10px] font-bold block ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                        ({isPositive ? '+' : ''}{roiPct.toFixed(2)}%)
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <button
                          onClick={() => setBrokerModalAsset(item)}
                          className="px-2 py-1 text-emerald-400 hover:text-white bg-emerald-950/60 hover:bg-emerald-600 rounded-lg border border-emerald-500/30 transition-all font-semibold text-[10px] flex items-center space-x-1"
                          title="Execute Trade Order"
                        >
                          <ShoppingCart className="w-3 h-3" />
                          <span>Buy</span>
                        </button>
                        <button
                          onClick={() => onAnalyzeTicker(item.ticker)}
                          className="p-1.5 text-purple-400 hover:text-purple-300 hover:bg-purple-950/60 rounded-lg transition-all"
                          title="AI Audit Asset"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onOpenAddModal(item)}
                          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                          title="Edit Position"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteAsset(item.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/60 rounded-lg transition-all"
                          title="Delete Position"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Broker Gateway Modal Triggered from Portfolio */}
      {brokerModalAsset && (
        <BrokerGatewayModal
          isOpen={!!brokerModalAsset}
          onClose={() => setBrokerModalAsset(null)}
          asset={{
            ticker: brokerModalAsset.ticker,
            name: brokerModalAsset.name,
            price: brokerModalAsset.currentPrice,
            currency: brokerModalAsset.currency,
          }}
        />
      )}
    </div>
  );
};
