import React, { useState, useEffect } from 'react';
import { PortfolioItem, Currency, AssetCategory } from '../types';
import { X, Plus, Save, DollarSign, IndianRupee, Layers } from 'lucide-react';

interface AddAssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (asset: Omit<PortfolioItem, 'id'>, editId?: string) => void;
  editingItem?: PortfolioItem | null;
}

export const AddAssetModal: React.FC<AddAssetModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingItem,
}) => {
  const [ticker, setTicker] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [category, setCategory] = useState<AssetCategory>('Stocks');
  const [market, setMarket] = useState<'Indian' | 'Global' | 'Crypto'>('Indian');
  const [buyPrice, setBuyPrice] = useState<number | ''>('');
  const [currentPrice, setCurrentPrice] = useState<number | ''>('');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [purchaseDate, setPurchaseDate] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (editingItem) {
      setTicker(editingItem.ticker);
      setName(editingItem.name);
      setCategory(editingItem.category);
      setMarket(editingItem.market);
      setBuyPrice(editingItem.buyPrice);
      setCurrentPrice(editingItem.currentPrice);
      setQuantity(editingItem.quantity);
      setPurchaseDate(editingItem.purchaseDate);
      setCurrency(editingItem.currency);
      setNotes(editingItem.notes || '');
    } else {
      setTicker('');
      setName('');
      setCategory('Stocks');
      setMarket('Indian');
      setBuyPrice('');
      setCurrentPrice('');
      setQuantity('');
      setPurchaseDate(new Date().toISOString().split('T')[0]);
      setCurrency('INR');
      setNotes('');
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker || !name || !buyPrice || !currentPrice || !quantity) return;

    onSave(
      {
        ticker: ticker.trim().toUpperCase(),
        name: name.trim(),
        category,
        market,
        buyPrice: Number(buyPrice),
        currentPrice: Number(currentPrice),
        quantity: Number(quantity),
        purchaseDate: purchaseDate || new Date().toISOString().split('T')[0],
        currency,
        notes: notes.trim(),
        dayChangePercent: 0.5,
      },
      editingItem?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#1E293B] border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <span>{editingItem ? 'Edit Investment Position' : 'Log New Investment Position'}</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Ticker / Symbol *</label>
              <input
                type="text"
                required
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                placeholder="e.g. RELIANCE.NS, NVDA, BTC"
                className="w-full bg-slate-900 text-white font-mono rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Asset Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Reliance Industries"
                className="w-full bg-slate-900 text-white rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AssetCategory)}
                className="w-full bg-slate-900 text-white rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="Stocks">Stocks</option>
                <option value="Mutual Funds">Mutual Funds</option>
                <option value="Crypto">Crypto</option>
                <option value="Gold">Gold</option>
                <option value="Real Estate">Real Estate</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 font-semibold block mb-1">Market Region</label>
              <select
                value={market}
                onChange={(e) => setMarket(e.target.value as any)}
                className="w-full bg-slate-900 text-white rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="Indian">🇮🇳 Indian (NSE/BSE)</option>
                <option value="Global">🇺🇸 Global (US/International)</option>
                <option value="Crypto">⚡ Crypto</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 font-semibold block mb-1">Denomination</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="w-full bg-slate-900 text-white rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Avg Buy Price *</label>
              <input
                type="number"
                step="any"
                required
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value ? Number(e.target.value) : '')}
                placeholder="0.00"
                className="w-full bg-slate-900 text-white font-mono rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-400 font-semibold block mb-1">Current Price *</label>
              <input
                type="number"
                step="any"
                required
                value={currentPrice}
                onChange={(e) => setCurrentPrice(e.target.value ? Number(e.target.value) : '')}
                placeholder="0.00"
                className="w-full bg-slate-900 text-white font-mono rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-400 font-semibold block mb-1">Quantity *</label>
              <input
                type="number"
                step="any"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value ? Number(e.target.value) : '')}
                placeholder="1"
                className="w-full bg-slate-900 text-white font-mono rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Purchase Date</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="w-full bg-slate-900 text-white font-mono rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Investment Notes</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Strategy or target rationale"
                className="w-full bg-slate-900 text-white rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{editingItem ? 'Update Position' : 'Save Position'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
