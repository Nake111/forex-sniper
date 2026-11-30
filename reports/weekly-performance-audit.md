# Forex Sniper — Weekly Performance Audit

- Generated: 2026-11-30T19:10:40.106Z
- Window: 2026-11-23T19:10:40.106Z to 2026-11-30T19:10:40.106Z
- Mode: PAPER / RESEARCH ONLY

## Independent agent accuracy

| Agent | BUY predictions | BUY accuracy | BUY false signals | SELL predictions | SELL accuracy | SELL false signals |
|---|---:|---:|---:|---:|---:|---:|
| FxTT market scanner | 11 | 18.18 | 9 | 23 | 39.13 | 14 |
| Gann/Hurst trend | 32 | 21.88 | 25 | 43 | 34.88 | 28 |
| Higher-timeframe confluence analyst | 21 | 9.52 | 19 | 48 | 43.75 | 27 |
| ICT/SMC structure | 15 | 53.33 | 7 | 12 | 50 | 6 |
| Liquidity sweep and reclaim analyst | 3 | 66.67 | 1 | 0 | n/a | 0 |
| M5 candle-quality analyst | 55 | 45.45 | 30 | 53 | 37.74 | 33 |
| Macro and news analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| Momentum analyst | 51 | 33.33 | 34 | 69 | 36.23 | 44 |
| Momentum exhaustion analyst | 24 | 33.33 | 16 | 25 | 44 | 14 |
| Quantitative agent 1 — weighted regression | 0 | n/a | 0 | 0 | n/a | 0 |
| Quantitative agent 2 — autoregression | 12 | 33.33 | 8 | 11 | 36.36 | 7 |
| Quantitative agent 3 — Kalman filter | 32 | 37.5 | 20 | 37 | 45.95 | 20 |
| Quantitative agent 4 — EWMA volatility | 28 | 39.29 | 17 | 38 | 42.11 | 22 |
| Quantitative agent 5 — cycle model | 18 | 22.22 | 14 | 17 | 17.65 | 14 |
| Quantitative agent 6 — analog search | 28 | 25 | 21 | 46 | 50 | 23 |
| SMC and liquidity analyst | 1 | 100 | 0 | 3 | 66.67 | 1 |
| Systematic breakout | 3 | 33.33 | 2 | 0 | n/a | 0 |
| Technical analyst | 29 | 10.34 | 26 | 67 | 38.81 | 41 |
| Trading-session breakout analyst | 2 | 50 | 1 | 0 | n/a | 0 |
| Volatility and regime analyst | 20 | 10 | 18 | 27 | 29.63 | 19 |
| Volume and auction analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| hpFX multi-timeframe | 10 | 20 | 8 | 30 | 36.67 | 19 |

## Market regimes

- **ABNORMAL:** 154 resolved forecasts
- **BEAR_TREND:** 1078 resolved forecasts
- **BULL_TREND:** 770 resolved forecasts
- **HIGH_VOLATILITY:** 198 resolved forecasts
- **RANGE:** 1650 resolved forecasts

## Execution evidence

- Quote observations: 183
- Valid quotes: 120
- Average quote age: 1748.6 ms
- Maximum quote age: 14980 ms
- Average observed spread: 0.2539 bps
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
