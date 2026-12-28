# Forex Sniper — Weekly Performance Audit

- Generated: 2026-12-28T16:37:19.584Z
- Window: 2026-12-21T16:37:19.584Z to 2026-12-28T16:37:19.584Z
- Mode: PAPER / RESEARCH ONLY

## Independent agent accuracy

| Agent | BUY predictions | BUY accuracy | BUY false signals | SELL predictions | SELL accuracy | SELL false signals |
|---|---:|---:|---:|---:|---:|---:|
| FxTT market scanner | 35 | 37.14 | 22 | 23 | 34.78 | 15 |
| Gann/Hurst trend | 55 | 41.82 | 32 | 58 | 46.55 | 31 |
| Higher-timeframe confluence analyst | 38 | 39.47 | 23 | 14 | 50 | 7 |
| ICT/SMC structure | 29 | 48.28 | 15 | 29 | 34.48 | 19 |
| Liquidity sweep and reclaim analyst | 2 | 50 | 1 | 6 | 33.33 | 4 |
| M5 candle-quality analyst | 86 | 33.72 | 57 | 96 | 32.29 | 65 |
| Macro and news analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| Momentum analyst | 98 | 37.76 | 61 | 93 | 34.41 | 61 |
| Momentum exhaustion analyst | 31 | 25.81 | 23 | 38 | 31.58 | 26 |
| Quantitative agent 1 — weighted regression | 0 | n/a | 0 | 0 | n/a | 0 |
| Quantitative agent 2 — autoregression | 23 | 34.78 | 15 | 21 | 57.14 | 9 |
| Quantitative agent 3 — Kalman filter | 62 | 38.71 | 38 | 58 | 34.48 | 38 |
| Quantitative agent 4 — EWMA volatility | 63 | 41.27 | 37 | 59 | 38.98 | 36 |
| Quantitative agent 5 — cycle model | 26 | 38.46 | 16 | 31 | 32.26 | 21 |
| Quantitative agent 6 — analog search | 47 | 38.3 | 29 | 58 | 37.93 | 36 |
| SMC and liquidity analyst | 2 | 50 | 1 | 8 | 37.5 | 5 |
| Systematic breakout | 9 | 33.33 | 6 | 7 | 28.57 | 5 |
| Technical analyst | 59 | 35.59 | 38 | 33 | 42.42 | 19 |
| Trading-session breakout analyst | 5 | 40 | 3 | 4 | 25 | 3 |
| Volatility and regime analyst | 35 | 31.43 | 24 | 18 | 33.33 | 12 |
| Volume and auction analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| hpFX multi-timeframe | 33 | 45.45 | 18 | 27 | 29.63 | 19 |

## Market regimes

- **ABNORMAL:** 132 resolved forecasts
- **BEAR_TREND:** 990 resolved forecasts
- **BULL_TREND:** 1320 resolved forecasts
- **HIGH_VOLATILITY:** 286 resolved forecasts
- **RANGE:** 3080 resolved forecasts

## Execution evidence

- Quote observations: 267
- Valid quotes: 162
- Average quote age: 1751 ms
- Maximum quote age: 12725 ms
- Average observed spread: 0.2274 bps
- Actual fills recorded: 0
- Slippage is not inferred from estimates; no actual fill means no observed slippage.

## Validation safeguards

- Holdout accessed: **No**
- Holdout used for tuning: **No**
- First 70% remains the only tuning segment.
- Final 30% remains reserved for one untouched evaluation after settings are frozen.
- 3/5 consensus threshold unchanged.
- No broker orders placed.

## Sample-size warning

Accuracy percentages are descriptive, not proof of profitability. Do not rank agents or change strategy settings on small samples; require adequate resolved samples and training-only validation.
