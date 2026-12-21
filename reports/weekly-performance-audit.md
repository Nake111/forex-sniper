# Forex Sniper — Weekly Performance Audit

- Generated: 2026-12-21T15:17:22.701Z
- Window: 2026-12-14T15:17:22.701Z to 2026-12-21T15:17:22.701Z
- Mode: PAPER / RESEARCH ONLY

## Independent agent accuracy

| Agent | BUY predictions | BUY accuracy | BUY false signals | SELL predictions | SELL accuracy | SELL false signals |
|---|---:|---:|---:|---:|---:|---:|
| FxTT market scanner | 28 | 42.86 | 16 | 26 | 42.31 | 15 |
| Gann/Hurst trend | 68 | 51.47 | 33 | 59 | 38.98 | 36 |
| Higher-timeframe confluence analyst | 3 | 0 | 3 | 52 | 26.92 | 38 |
| ICT/SMC structure | 25 | 40 | 15 | 29 | 44.83 | 16 |
| Liquidity sweep and reclaim analyst | 1 | 100 | 0 | 1 | 100 | 0 |
| M5 candle-quality analyst | 82 | 35.37 | 53 | 70 | 34.29 | 46 |
| Macro and news analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| Momentum analyst | 89 | 32.58 | 60 | 77 | 33.77 | 51 |
| Momentum exhaustion analyst | 33 | 27.27 | 24 | 26 | 30.77 | 18 |
| Quantitative agent 1 — weighted regression | 0 | n/a | 0 | 0 | n/a | 0 |
| Quantitative agent 2 — autoregression | 13 | 38.46 | 8 | 14 | 42.86 | 8 |
| Quantitative agent 3 — Kalman filter | 66 | 34.85 | 43 | 53 | 37.74 | 33 |
| Quantitative agent 4 — EWMA volatility | 69 | 34.78 | 45 | 51 | 41.18 | 30 |
| Quantitative agent 5 — cycle model | 25 | 32 | 17 | 28 | 32.14 | 19 |
| Quantitative agent 6 — analog search | 52 | 40.38 | 31 | 55 | 36.36 | 35 |
| SMC and liquidity analyst | 4 | 25 | 3 | 5 | 60 | 2 |
| Systematic breakout | 8 | 62.5 | 3 | 8 | 62.5 | 3 |
| Technical analyst | 23 | 30.43 | 16 | 65 | 29.23 | 46 |
| Trading-session breakout analyst | 4 | 100 | 0 | 7 | 57.14 | 3 |
| Volatility and regime analyst | 15 | 26.67 | 11 | 34 | 32.35 | 23 |
| Volume and auction analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| hpFX multi-timeframe | 30 | 40 | 18 | 37 | 32.43 | 25 |

## Market regimes

- **ABNORMAL:** 110 resolved forecasts
- **BEAR_TREND:** 1166 resolved forecasts
- **BULL_TREND:** 1166 resolved forecasts
- **HIGH_VOLATILITY:** 176 resolved forecasts
- **RANGE:** 2552 resolved forecasts

## Execution evidence

- Quote observations: 239
- Valid quotes: 167
- Average quote age: 1784.4 ms
- Maximum quote age: 14892 ms
- Average observed spread: 0.2291 bps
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
