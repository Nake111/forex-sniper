# Forex Sniper

An educational EUR/USD market-analysis project. The first version will collect historical market data, calculate technical indicators, and generate testable analysis signals. It will not place live trades.

## Project stages
1. Set up the Node.js project.
2. Download historical EUR/USD candles.
3. Calculate EMA, RSI, MACD, and ATR.
4. Build and backtest signal rules.
5. Add scheduled GitHub Actions runs and safe notifications.

## Requirements
- Node.js 20 or newer
- npm

## Setup
```bash
npm install
npm run check
npm start
```

## Security
Never commit API keys, passwords, broker credentials, or `.env` files.

## Disclaimer
For research and education only. Signals are not financial advice. Backtest results do not guarantee future performance.

Read and write is enabled, then reconnect or refresh the GitHub connection in ChatGPT.

## BTCUSD correlation-aware agent mixture and reference-quality gate

The BTCUSD report groups the legacy, Donchian and combined strategies as a correlated strategy family, then separately checks M15/H1 context and M5 entry timing. It does not treat the same candle stream as independent votes. A three-layer research confluence is descriptive only and has zero signal weight.

Before the combined signal can produce BUY/SELL, the pipeline validates the Binance reference snapshot timestamp, bid/ask integrity, last-price-to-book-midpoint deviation, and Binance/Coinbase price divergence. Missing, stale, crossed or divergent reference data blocks the signal. Binance BTCUSDT and Coinbase BTC-USD remain spot proxies, not broker CFD quotes. No live execution is enabled.
