import React from 'react';
import { TransactionItem, Currency } from '../types';
import { USD_TO_INR } from '../data/mockPortfolio';
import { ArrowDownLeft, ArrowUpRight, DollarSign, IndianRupee, History, Calendar } from 'lucide-react';

interface TransactionsFeedProps {
  transactions: TransactionItem[];
  currency: Currency;
}

export const TransactionsFeed: React.FC<TransactionsFeedProps> = ({ transactions, currency }) => {
  const symbol = currency === 'INR' ? '₹' : '$';

  const getConvertedValue = (amount: number, itemCurrency: Currency): number => {
    if (itemCurrency === currency) return amount;
    if (currency === 'INR' && itemCurrency === 'USD') return amount * USD_TO_INR;
    if (currency === 'USD' && itemCurrency === 'INR') return amount / USD_TO_INR;
    return amount;
  };

  return (
    <div className="bg-[#1E293B]/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <History className="w-5 h-5 text-indigo-400" />
          <span>Recent Activity & Transactions</span>
        </h3>
        <span className="text-xs text-slate-400 font-mono">{transactions.length} Records</span>
      </div>

      <div className="space-y-3">
        {transactions.map((tx) => {
          const totalConverted = getConvertedValue(tx.amount, tx.currency);
          const priceConverted = getConvertedValue(tx.price, tx.currency);

          const isBuy = tx.type === 'BUY';
          const isDividend = tx.type === 'DIVIDEND';

          return (
            <div
              key={tx.id}
              className="flex items-center justify-between p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 hover:border-slate-700 transition-all text-xs"
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`p-2.5 rounded-xl flex items-center justify-center ${
                    isBuy
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : isDividend
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}
                >
                  {isBuy ? (
                    <ArrowDownLeft className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </div>

                <div>
                  <div className="font-bold text-white flex items-center space-x-1.5">
                    <span>{tx.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                      {tx.ticker}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center space-x-2 mt-0.5">
                    <span className="capitalize font-semibold text-slate-300">{tx.type}</span>
                    <span>•</span>
                    <span>{tx.shares} Units @ {symbol}{priceConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono font-extrabold text-white">
                  {symbol}{totalConverted.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-[10px] text-slate-500 flex items-center justify-end space-x-1 mt-0.5">
                  <Calendar className="w-3 h-3" />
                  <span>{tx.date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
