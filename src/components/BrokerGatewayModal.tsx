import React, { useState, useEffect } from 'react';
import { X, ExternalLink, ShieldCheck, Zap, ArrowRight, Info, CheckCircle2, AlertCircle, ShoppingCart } from 'lucide-react';

interface BrokerGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  asset: {
    ticker: string;
    name: string;
    price: number;
    currency: string;
  } | null;
}

type BrokerId = 'zerodha' | 'upstox' | 'groww' | 'smallcase' | 'angelone' | 'dhan';

interface BrokerOption {
  id: BrokerId;
  name: string;
  tagline: string;
  badgeColor: string;
  bgColor: string;
  borderColor: string;
  popularIn: string;
  getUrl: (ticker: string, qty: number, exchange: string, orderType: string) => string;
}

export const BrokerGatewayModal: React.FC<BrokerGatewayModalProps> = ({
  isOpen,
  onClose,
  asset,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [exchange, setExchange] = useState<'NSE' | 'BSE'>('NSE');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [limitPrice, setLimitPrice] = useState<number>(0);
  const [selectedBroker, setSelectedBroker] = useState<BrokerId>('zerodha');
  const [showSmallcaseSdkNotice, setShowSmallcaseSdkNotice] = useState<boolean>(false);
  const [executionSuccessMsg, setExecutionSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (asset) {
      setLimitPrice(asset.price);
      setExecutionSuccessMsg(null);
    }
  }, [asset, isOpen]);

  if (!isOpen || !asset) return null;

  // Clean stock symbol without exchange suffix (e.g. RELIANCE.NS -> RELIANCE)
  const cleanSymbol = asset.ticker.replace('.NS', '').replace('.BO', '');
  const executionPrice = orderType === 'LIMIT' ? limitPrice : asset.price;
  const estimatedOrderValue = executionPrice * quantity;
  const estimatedBrokerage = 20; // Standard flat ₹20 or 0.03% in Indian equity delivery
  const estimatedSTTAndTaxes = Number((estimatedOrderValue * 0.001).toFixed(2));
  const totalMarginRequired = estimatedOrderValue + estimatedBrokerage + estimatedSTTAndTaxes;

  const BROKERS: BrokerOption[] = [
    {
      id: 'zerodha',
      name: 'Zerodha Kite',
      tagline: 'Direct Kite Order prefill & Kite Connect API',
      badgeColor: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      bgColor: 'hover:bg-orange-950/20',
      borderColor: selectedBroker === 'zerodha' ? 'border-orange-500 bg-orange-950/30' : 'border-slate-800',
      popularIn: '#1 Broker in India',
      getUrl: (sym, qty, exch, type) =>
        `https://kite.zerodha.com/om/buy?tradingsymbol=${sym}&exchange=${exch}&quantity=${qty}&order_type=${type}`,
    },
    {
      id: 'groww',
      name: 'Groww',
      tagline: 'Instant 1-click stock page redirect',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      bgColor: 'hover:bg-emerald-950/20',
      borderColor: selectedBroker === 'groww' ? 'border-emerald-500 bg-emerald-950/30' : 'border-slate-800',
      popularIn: 'Zero Brokerage Delivery',
      getUrl: (sym) => `https://groww.in/stocks/${sym.toLowerCase()}`,
    },
    {
      id: 'upstox',
      name: 'Upstox Pro',
      tagline: 'Upstox API v2 prefilled order portal',
      badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      bgColor: 'hover:bg-purple-950/20',
      borderColor: selectedBroker === 'upstox' ? 'border-purple-500 bg-purple-950/30' : 'border-slate-800',
      popularIn: 'Pro Trader Choice',
      getUrl: (sym) => `https://pro.upstox.com/search?query=${sym}`,
    },
    {
      id: 'smallcase',
      name: 'Smallcase Gateway',
      tagline: 'Embedded in-app transactional widget',
      badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      bgColor: 'hover:bg-blue-950/20',
      borderColor: selectedBroker === 'smallcase' ? 'border-blue-500 bg-blue-950/30' : 'border-slate-800',
      popularIn: 'Seamless Gateway SDK',
      getUrl: (sym) => `https://www.smallcase.com/`,
    },
    {
      id: 'angelone',
      name: 'Angel One',
      tagline: 'SmartAPI direct web portal search',
      badgeColor: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      bgColor: 'hover:bg-indigo-950/20',
      borderColor: selectedBroker === 'angelone' ? 'border-indigo-500 bg-indigo-950/30' : 'border-slate-800',
      popularIn: 'Full Service Broker',
      getUrl: (sym) => `https://trade.angelone.in/`,
    },
    {
      id: 'dhan',
      name: 'Dhan HQ',
      tagline: 'Lightning fast order execution API',
      badgeColor: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
      bgColor: 'hover:bg-teal-950/20',
      borderColor: selectedBroker === 'dhan' ? 'border-teal-500 bg-teal-950/30' : 'border-slate-800',
      popularIn: 'Lightning Fast',
      getUrl: (sym) => `https://dhan.co/`,
    },
  ];

  const handleExecuteTrade = () => {
    const brokerObj = BROKERS.find((b) => b.id === selectedBroker);
    if (!brokerObj) return;

    if (selectedBroker === 'smallcase') {
      setShowSmallcaseSdkNotice(true);
      setExecutionSuccessMsg(`Triggered Smallcase Gateway payload for ${cleanSymbol} (Qty: ${quantity})`);
      return;
    }

    const targetUrl = brokerObj.getUrl(cleanSymbol, quantity, exchange, orderType);
    setExecutionSuccessMsg(`Redirecting order to ${brokerObj.name} in a secure tab...`);

    // Code comment for real API integrations:
    /**
     * ZERODHA KITE CONNECT API INTEGRATION CODE PATTERN:
     * const kite = new KiteConnect({ api_key: process.env.ZERODHA_KITE_API_KEY });
     * kite.placeOrder("regular", {
     *   exchange: exchange,
     *   tradingsymbol: cleanSymbol,
     *   transaction_type: "BUY",
     *   quantity: quantity,
     *   order_type: orderType,
     *   product: "CNC" // Cash 'n Carry Delivery
     * });
     * 
     * SMALLCASE GATEWAY SDK INTEGRATION CODE PATTERN:
     * import { smallcaseGateway } from "@smallcase/gateway-react";
     * smallcaseGateway.triggerTransaction({
     *   transactionToken: "TRANSACTION_TOKEN_FROM_BACKEND",
     *   smallcaseAuthToken: "USER_AUTH_TOKEN"
     * });
     */

    setTimeout(() => {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#1E293B] border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <span>Select Your Broker to Execute Trade</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Smart Gateway
                </span>
              </h3>
              <p className="text-xs text-slate-400">Order prefill for Indian & Global stock exchanges</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-xs">
          {/* Order Summary Header Card */}
          <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span className="text-[10px] text-slate-400 font-semibold uppercase block">Asset Details</span>
              <span className="text-base font-extrabold text-white">{asset.name}</span>
              <span className="text-xs font-mono font-bold text-purple-400 ml-2">({cleanSymbol})</span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 font-semibold uppercase block">Live Market Price</span>
              <span className="text-base font-extrabold text-emerald-400 font-mono">
                {asset.currency === 'INR' ? '₹' : '$'}
                {asset.price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 font-semibold uppercase block">Estimated Order Total</span>
              <span className="text-base font-extrabold text-white font-mono">
                {asset.currency === 'INR' ? '₹' : '$'}
                {totalMarginRequired.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Order Parameters (Quantity, Order Type, Exchange) */}
          <div className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Configure Order Parameters</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Quantity */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Quantity (Shares)</label>
                <div className="flex items-center space-x-1">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-slate-900 text-white font-mono rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                  />
                </div>
                {/* Quantity Quick Presets */}
                <div className="flex space-x-1 mt-1.5">
                  {[1, 5, 10, 25, 50, 100].map((q) => (
                    <button
                      key={q}
                      onClick={() => setQuantity(q)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all ${
                        quantity === q
                          ? 'bg-emerald-600 text-white font-bold'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {q}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Type */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Order Type</label>
                <div className="grid grid-cols-2 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-700">
                  <button
                    type="button"
                    onClick={() => setOrderType('MARKET')}
                    className={`py-1.5 rounded-lg font-semibold text-center transition-all ${
                      orderType === 'MARKET' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Market
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('LIMIT')}
                    className={`py-1.5 rounded-lg font-semibold text-center transition-all ${
                      orderType === 'LIMIT' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Limit
                  </button>
                </div>
              </div>

              {/* Exchange */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Target Exchange</label>
                <div className="grid grid-cols-2 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-700">
                  <button
                    type="button"
                    onClick={() => setExchange('NSE')}
                    className={`py-1.5 rounded-lg font-semibold text-center transition-all ${
                      exchange === 'NSE' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    NSE
                  </button>
                  <button
                    type="button"
                    onClick={() => setExchange('BSE')}
                    className={`py-1.5 rounded-lg font-semibold text-center transition-all ${
                      exchange === 'BSE' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    BSE
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Broker Selection Grid */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Choose Execution Platform / Broker:
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BROKERS.map((broker) => (
                <div
                  key={broker.id}
                  onClick={() => {
                    setSelectedBroker(broker.id);
                    setShowSmallcaseSdkNotice(false);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${broker.bgColor} ${broker.borderColor}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{broker.name}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${broker.badgeColor}`}>
                      {broker.popularIn}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{broker.tagline}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Smallcase SDK Code & Gateway Notice */}
          {showSmallcaseSdkNotice && (
            <div className="bg-blue-950/60 border border-blue-500/40 rounded-xl p-4 space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-blue-300 font-bold">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>Smallcase Gateway SDK Ready</span>
              </div>
              <p className="text-slate-300 text-[11px]">
                In a production build, Smallcase Gateway opens an inline drawer popup so users execute without leaving the platform.
              </p>
              <pre className="bg-slate-900 p-2.5 rounded-lg font-mono text-[10px] text-emerald-400 overflow-x-auto border border-slate-800">
{`// Example Smallcase Gateway Trigger:
import { smallcaseGateway } from '@smallcase/gateway-react';

smallcaseGateway.triggerTransaction({
  transactionToken: "TOKEN_FROM_BACKEND",
  smallcaseAuthToken: "USER_AUTH_TOKEN"
});`}
              </pre>
            </div>
          )}

          {/* Execution Feedback Message */}
          {executionSuccessMsg && (
            <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl p-3 text-xs text-emerald-300 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{executionSuccessMsg}</span>
            </div>
          )}

          {/* Disclaimer Banner */}
          <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-800 text-[11px] text-slate-400 flex items-start space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-300 block">Fintech Regulatory & Direct Order Disclaimer</strong>
              Orders are executed directly through your registered broker account. FinPulse AI does not store, handle, or manage your brokerage funds or order books.
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <div className="text-xs text-slate-400 font-mono">
            Est. Total: <strong className="text-white font-bold">{asset.currency === 'INR' ? '₹' : '$'}{totalMarginRequired.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</strong>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-all text-xs font-semibold"
            >
              Cancel
            </button>

            <button
              onClick={handleExecuteTrade}
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all border border-emerald-400/30 flex items-center space-x-2 active:scale-95"
            >
              <span>Execute Order via {BROKERS.find((b) => b.id === selectedBroker)?.name}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
