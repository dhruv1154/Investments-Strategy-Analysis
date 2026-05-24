export interface BacktestConfig {
  ticker: string;          // e.g. "RELIANCE.NS"
  benchmarkTicker: string; // e.g. "^NSEI" (Nifty 50)
  startDate: string;       // e.g. "2018-01-01"
  endDate: string;         // e.g. "2026-05-24"
  fastSmaPeriod: number;   // e.g. 50
  slowSmaPeriod: number;   // e.g. 200
  transactionCost: number; // e.g. 0.1 for 0.1% fee
}

export interface TradeLog {
  date: string;
  type: 'BUY' | 'SELL';
  price: number;
  shares: number;
  feePaid: number;
  portfolioValue: number;
  cash: number;
}

export interface DailyPerformancePoint {
  date: string;              // YYYY-MM-DD
  price: number;             // Stock Close Price
  fastSMA: number | null;    // Fast SMA value
  slowSMA: number | null;    // Slow SMA value
  portfolioVal: number;      // Cash + shares * price (scaled to Base 100 on start date)
  benchmarkVal: number;      // Benchmark buy & hold value (scaled to Base 100 on start date)
  portfolioDrawdown: number; // in %
  benchmarkDrawdown: number; // in %
  signal: 'BUY' | 'SELL' | 'HOLD';
  position: 'CASH' | 'LONG';
}

export interface PerformanceMetrics {
  cumulativeReturn: number;           // e.g. 154.5%
  benchmarkCumulativeReturn: number;  // e.g. 98.2%
  cagr: number;                       // e.g. 12.4%
  benchmarkCagr: number;              // e.g. 8.1%
  sharpeRatio: number;                // Sharpe ratio (e.g. 1.15)
  benchmarkSharpeRatio: number;       // Benchmark Sharpe
  maxDrawdown: number;                // e.g. -24.5%
  benchmarkMaxDrawdown: number;       // e.g. -29.2%
  annualizedVolatility: number;       // e.g. 18.5%
  benchmarkVolatility: number;        // e.g. 16.2%
  numTrades: number;                  // e.g. 12
  totalFees: number;                  // e.g. ₹450
  winRate: number;                    // percentage of winning trades (where sell price > buy price)
  sortinoRatio: number;               // Sortino focusing on downside volatility
  profitFactor: number;               // Gross profit / Gross loss
  recoveryFactor: number;             // CAGR / MaxDrawdown
  informationRatio: number;           // Active Return / Tracking Error
  averageWin: number;                 // Avg return in winning trade (in %)
  averageLoss: number;                // Avg return in losing trade (in %)
  expectancy: number;                 // Trade mathematical expectancy
}

export interface GridPoint {
  fast: number;
  slow: number;
  cagr: number;
  sharpe: number;
  maxDrawdown: number;
}

export interface BacktestResult {
  config: BacktestConfig;
  dailyPerformance: DailyPerformancePoint[];
  metrics: PerformanceMetrics;
  tradeLogs: TradeLog[];
  gridMetrics?: GridPoint[];
}
