# Investment Strategy Backtesting Framework

An end-to-end, high-performance quantitative research terminal engineered to simulate, analyze, and optimize trend-following strategies across multi-asset classes (e.g., Indian and Global Equities, Benchmark Indices). 

Designed to meet institutional standards, this platform moves beyond simple cumulative returns by incorporating rigorous risk-adjusted performance evaluations, parameter stability mapping, and industry-standard friction modeling.

---

## Architectural Overview

This system is built as a single-page quantitative workstation designed for rapid strategy formulation and stress-testing.

*   **Quantitative Engine (`/src/lib/quantEngine.ts`)**: A custom-built, lightweight vectorized simulation engine that aligns and processes daily closing price data against customizable moving average envelopes.
*   **Data Sourcing**: Real-time mock/simulated and historical physical end-of-day price data alignment, supporting tickers like Reliance (`RELIANCE.NS`) alongside corresponding Benchmark Indicies (e.g., NIFTY 50 `^NSEI`).
*   **High-Fidelity Visualizer (`/src/App.tsx`)**: Reactive canvas powered by Recharts that visualizes compounding asset curves, maximum drawdown intervals, and overlay lines for Fast/Slow Simple Moving Averages (SMAs).

---

## Core Institutional Features

### 1. Robust Risk-Adjusted Diagnostics
The performance engine computes classic and modern portfolio metrics that modern hedge funds and quant desks evaluate:
*   **Localized Risk-Free Adjustments**: Dynamically shifts benchmark targets (e.g., 6.5% risk-free rate for Indian equities via `.NS` and 5.0% for Global/US markets).
*   **Sharpe Ratio**: Annualized excess return relative to standard deviation of daily portfolio returns.
*   **Sortino Ratio**: Measures risk-adjusted return focusing exclusively on downside semi-deviation. Ideal for penalizing only harmful downside volatility while ignoring upside volatility.
*   **Information Ratio (IR)**: Spells out the active manager's skill by examining the active return relative to the annualized **Tracking Error** versus the benchmark index.
*   **Profit & Recovery Factors**:
    *   *Profit Factor*: Sum of gross profits over gross losses (values > 1.1 denote a structurally profitable system).
    *   *Recovery Factor*: Strategy CAGR divided by the absolute value of Max Drawdown.
*   **Mathematical Expectancy**: Expected return percentage per trade based on the win rate and the win/loss size ratio, showing if the system has a sustainable mathematical edge.

### 2. High-Fidelity Signal Annotation Charting
*   **Golden Cross Indicators (▲)**: Prominent upward green triangular markers are rendered at the exact crossover point where the Short SMA breaches above the Long SMA, triggering a long position.
*   **Death Cross Indicators (◆)**: Prominent red diamonds mark the exact session where the Short SMA falls below the Long SMA, generating a liquidating sell-to-cash.
*   **Multi-Perspective Chart Tabs**:
    *   *Equity Curve*: Compares the active portfolio growth (starting from base ₹100,000) against the Buy-and-Hold Benchmark Index.
    *   *Drawdown Profile*: Visualizes the peak-to-trough equity erosion in real-time, helping researchers evaluate pain thresholds.
    *   *Price / SMA Tunnel*: Overlays the asset's closing prices alongside the configured Fast and Slow SMA bounds.

### 3. Exhaustive Grid Search Parameter Optimizer
To safeguard against **overfitting / curve-fitting bias** (a critical red flag in quant interviews), the **Grid Optimizer** executes a 25-cell nearby matrix sweeps:
*   Generates alternative moving average parameter pairs (centered around your current inputs).
*   Evaluates CAGR, Sharpe Ratio, and Drawdowns across all pairs.
*   Helps you identify a **"Robustness Valley"**—an area in the parameter space where nearby settings also deliver strong returns, confirming the strategy is robust and not an isolated statistical fluke.

### 4. Professional Quantitative Guardrails
*   **Look-Ahead Bias Shield**: Inputs are structurally aligned chronologically; signal checks at day $T$ rely solely on information from day $T$ or earlier.
*   **Survivorship Bias Panel**: Highlights realistic index tracking issues like survivorship bias (e.g., omitting bankrupt/delisted assets).
*   **Slippage & Transaction Drag Modeling**: Includes custom percentage-based transaction charges per trade (clearing, brokerage, and bid-ask spread friction) to prevent inflated backtest paper gains.

---

## Step-by-Step Operator Guide

To fully leverage the terminal for analysis, interviews, or research presentations, follow this workflow:

### Step 1: Configure Strategy Inputs
1.  **Ticker Select**: Choose an asset (such as `RELIANCE.NS`) or enter your own.
2.  **Date Window**: Restrict or expand the range of analysis (e.g., 5-year periods for full-cycle testing).
3.  **Transaction Cost**: Configure the friction penalty percentage (default `0.10%` per trade). Real-world strategies can crumble under high commission rates or wide bid-ask spreads; testing this simulates institutional execution.
4.  **Moving Average Parameters**: Set the Fast SMA period (e.g., 20 days) and Slow SMA period (e.g., 50 days).

### Step 2: Running the Backtest
Click **Run Backtest Engine**. The math kernel processes the historical feed, outputs trading signals, compiles the trade logs, and computes all performance ratios dynamically.

### Step 3: Interpreting the Quantitative Dashboard
Locate the metric readouts on the top executive board:
*   **Alpha Indicator**: Outperformance over the market index.
*   **Sharpe vs. Sortino Comparison**: If the Sortino is significantly higher than the Sharpe, the strategy is successfully avoiding deep tail-risk events while capturing upside momentum.
*   **Drawdown Metrics**: Focus on *Max Drawdown*. An institutional client generally rejects strategies with a Max Drawdown greater than the CAGR (Recovery Factor < 1.0) unless the Sharpe is exceptional.
*   **Math Expectancy**: Verify that expectancy is positive. An expectancy of `+1.5%` means that on average, regardless of the individual trade outcome, the statistical advantage yields 1.5% per trade over time.

### Step 4: Assessing Parameter Robustness
Click the **Grid Optimizer** tab on the lower panel:
*   Examine the table.
*   Look for the **"Active"** row.
*   Check if the neighboring parameters (e.g., if you used 20 vs 50, check 15 vs 40, 25 vs 60, etc.) maintains healthy, positive Sharpe ratios (color-coded as **Strong** or **Excellent**).
*   *Red Flag*: If your active config shows a high Sharpe ratio of 1.5, but every neighboring block is Sub-Optimal or Negative, the strategy is highly overfitted to old historical records and will likely fail in live execution.
*   *Green Flag*: A cluster of blue and green rows representing stable nearby setups suggests a highly robust trend-following system.

---

## Local Development & Execution

To run this application on your local machine, follow these standard Node/Vite operations.

### Installation
```bash
# Clone the repository and navigate into the folder
cd quant-backtest-optimizer

# Install standard dependencies
npm install
```

### Development Server
Spin up the local web-based quantitative terminal:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) or the port displayed in your terminal.

### Production Compiles
Bundle the client application into minimized, production-ready static assets:
```bash
# Compiles the static assets and server entry point under dist/
npm run build

# Start the Node runtime environment
npm start
```