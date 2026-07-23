export type Currency = 'INR' | 'USD';

export type AssetCategory = 'Stocks' | 'Mutual Funds' | 'Crypto' | 'Gold' | 'Real Estate';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type ValuationStatus = 'Overvalued' | 'Fair' | 'Undervalued';

export type SentimentType = 'Bullish' | 'Neutral' | 'Bearish';

export interface PortfolioItem {
  id: string;
  ticker: string;
  name: string;
  category: AssetCategory;
  market: 'Indian' | 'Global' | 'Crypto';
  buyPrice: number;
  currentPrice: number;
  quantity: number;
  purchaseDate: string;
  currency: Currency;
  notes?: string;
  dayChangePercent?: number;
}

export interface TransactionItem {
  id: string;
  ticker: string;
  name: string;
  type: 'BUY' | 'SELL' | 'DIVIDEND';
  amount: number;
  shares: number;
  price: number;
  date: string;
  currency: Currency;
}

export interface AssetAnalysis {
  ticker: string;
  name: string;
  category: string;
  fundamentalScore: number; // 0 to 100
  riskLevel: RiskLevel;
  valuationStatus: ValuationStatus;
  sentiment: SentimentType;
  shortTermOutlook: string;
  longTermOutlook: string;
  strengths: string[];
  weaknesses: string[];
  targetPriceRange: {
    low: number;
    mid: number;
    high: number;
    currency: string;
  };
  keyRatios: {
    peRatio?: string;
    pbRatio?: string;
    marketCap?: string;
    dividendYield?: string;
    beta?: string;
    fiftyTwoWeekRange?: string;
  };
  aiSummary: string;
  groundingSources?: Array<{ title: string; url: string }>;
  timestamp?: string;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  currency: Currency;
  flag?: string;
}

export interface HistoricalGrowthData {
  month: string;
  portfolioValue: number;
  benchmarkNifty: number;
  benchmarkSP500: number;
}
