import React, { useState } from 'react';
import { PortfolioItem, TransactionItem, Currency, MarketIndex } from './types';
import {
  INITIAL_PORTFOLIO,
  INITIAL_TRANSACTIONS,
  INITIAL_MARKET_INDICES,
  USD_TO_INR
} from './data/mockPortfolio';

import { Header } from './components/Header';
import { PortfolioOverview } from './components/PortfolioOverview';
import { AssetAnalyzer } from './components/AssetAnalyzer';
import { PortfolioTracker } from './components/PortfolioTracker';
import { AddAssetModal } from './components/AddAssetModal';
import { TransactionsFeed } from './components/TransactionsFeed';
import { BenchmarkComparison } from './components/BenchmarkComparison';

import { LayoutDashboard, Sparkles, Layers, History, ShieldAlert, Code2, Heart } from 'lucide-react';

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO);
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [marketIndices, setMarketIndices] = useState<MarketIndex[]>(INITIAL_MARKET_INDICES);
  const [currency, setCurrency] = useState<Currency>('INR');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analyzer' | 'holdings' | 'transactions'>('dashboard');

  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Toggle Currency
  const handleToggleCurrency = (newCurr: Currency) => {
    setCurrency(newCurr);
  };

  // Add or Edit Portfolio Item
  const handleSaveAsset = (assetData: Omit<PortfolioItem, 'id'>, editId?: string) => {
    if (editId) {
      setPortfolio((prev) =>
        prev.map((item) => (item.id === editId ? { ...assetData, id: editId } : item))
      );
    } else {
      const newId = `p_${Date.now()}`;
      const newItem: PortfolioItem = { ...assetData, id: newId };
      setPortfolio((prev) => [newItem, ...prev]);

      // Automatically log transaction
      const newTx: TransactionItem = {
        id: `t_${Date.now()}`,
        ticker: newItem.ticker,
        name: newItem.name,
        type: 'BUY',
        amount: newItem.buyPrice * newItem.quantity,
        shares: newItem.quantity,
        price: newItem.buyPrice,
        date: new Date().toISOString().split('T')[0],
        currency: newItem.currency,
      };
      setTransactions((prev) => [newTx, ...prev]);
    }
  };

  // Delete Portfolio Item
  const handleDeleteAsset = (id: string) => {
    setPortfolio((prev) => prev.filter((item) => item.id !== id));
  };

  // Open Modal for Editing
  const handleOpenEditModal = (item?: PortfolioItem) => {
    setEditingItem(item || null);
    setIsAddModalOpen(true);
  };

  // Quick Action from AI Analyzer to add asset
  const handleAddStockFromAnalyzer = (ticker: string, name: string, category: string, targetPrice: number) => {
    setEditingItem({
      id: '',
      ticker,
      name,
      category: (category as any) || 'Stocks',
      market: ticker.endsWith('.NS') ? 'Indian' : 'Global',
      buyPrice: targetPrice * 0.9,
      currentPrice: targetPrice,
      quantity: 10,
      purchaseDate: new Date().toISOString().split('T')[0],
      currency: ticker.endsWith('.NS') ? 'INR' : 'USD',
      notes: 'Added via Gemini AI Investment Audit',
      dayChangePercent: 1.2,
    });
    setIsAddModalOpen(true);
  };

  // Navigate to AI Analyzer tab with ticker search
  const handleAnalyzeTicker = (ticker: string) => {
    setActiveTab('analyzer');
  };

  // Simulate Refresh Market Data
  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setMarketIndices((prev) =>
        prev.map((idx) => {
          const delta = (Math.random() - 0.48) * 0.5;
          const newValue = idx.value * (1 + delta / 100);
          return {
            ...idx,
            value: Number(newValue.toFixed(2)),
            changePercent: Number((idx.changePercent + delta).toFixed(2)),
          };
        })
      );
      setIsRefreshing(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-purple-500 selection:text-white flex flex-col">
      {/* Header Bar */}
      <Header
        currency={currency}
        onToggleCurrency={handleToggleCurrency}
        marketIndices={marketIndices}
        onOpenAddModal={() => handleOpenEditModal()}
        onOpenAIAnalyzer={() => setActiveTab('analyzer')}
        isRefreshing={isRefreshing}
        onRefreshData={handleRefreshData}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Navigation Tabs Bar */}
        <div className="flex items-center space-x-2 border-b border-slate-800/80 pb-3 overflow-x-auto scrollbar-none text-xs">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard & Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('analyzer')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
              activeTab === 'analyzer'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>AI Investment Analyzer</span>
          </button>

          <button
            onClick={() => setActiveTab('holdings')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
              activeTab === 'holdings'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Portfolio Tracker ({portfolio.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
              activeTab === 'transactions'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Transactions ({transactions.length})</span>
          </button>
        </div>

        {/* Tab 1: Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            <PortfolioOverview
              portfolio={portfolio}
              currency={currency}
              onOpenAddModal={() => handleOpenEditModal()}
              onOpenAIAnalyzer={() => setActiveTab('analyzer')}
            />

            <BenchmarkComparison currency={currency} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PortfolioTracker
                  portfolio={portfolio}
                  currency={currency}
                  onOpenAddModal={handleOpenEditModal}
                  onDeleteAsset={handleDeleteAsset}
                  onAnalyzeTicker={handleAnalyzeTicker}
                />
              </div>
              <div className="lg:col-span-1">
                <TransactionsFeed transactions={transactions.slice(0, 5)} currency={currency} />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: AI Investment Analyzer View */}
        {activeTab === 'analyzer' && (
          <div className="animate-fadeIn">
            <AssetAnalyzer
              currency={currency}
              onAddStockToPortfolio={handleAddStockFromAnalyzer}
            />
          </div>
        )}

        {/* Tab 3: Holdings & Asset Logger View */}
        {activeTab === 'holdings' && (
          <div className="animate-fadeIn">
            <PortfolioTracker
              portfolio={portfolio}
              currency={currency}
              onOpenAddModal={handleOpenEditModal}
              onDeleteAsset={handleDeleteAsset}
              onAnalyzeTicker={handleAnalyzeTicker}
            />
          </div>
        )}

        {/* Tab 4: Transactions Feed View */}
        {activeTab === 'transactions' && (
          <div className="animate-fadeIn">
            <TransactionsFeed transactions={transactions} currency={currency} />
          </div>
        )}
      </main>

      {/* Add / Edit Investment Modal */}
      <AddAssetModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveAsset}
        editingItem={editingItem}
      />

      {/* Footer */}
      <footer className="mt-12 bg-[#0B132B] border-t border-slate-800 py-6 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-200">FinPulse AI</span>
            <span>•</span>
            <span>Powered by Gemini 3.6 & Server-Side Financial Intelligence</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] font-mono">
            <span>Tailored for 🇮🇳 NSE/BSE & 🇺🇸 Global Capital Markets</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">Live System Operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
