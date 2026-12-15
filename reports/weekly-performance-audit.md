# Forex Sniper — Weekly Performance Audit

- Generated: 2026-12-15T01:39:56.715Z
- Window: 2026-12-08T01:39:56.715Z to 2026-12-15T01:39:56.715Z
- Mode: PAPER / RESEARCH ONLY

## Independent agent accuracy

| Agent | BUY predictions | BUY accuracy | BUY false signals | SELL predictions | SELL accuracy | SELL false signals |
|---|---:|---:|---:|---:|---:|---:|
| FxTT market scanner | 20 | 35 | 13 | 17 | 52.94 | 8 |
| Gann/Hurst trend | 26 | 26.92 | 19 | 29 | 48.28 | 15 |
| Higher-timeframe confluence analyst | 2 | 0 | 2 | 13 | 38.46 | 8 |
| ICT/SMC structure | 12 | 41.67 | 7 | 12 | 41.67 | 7 |
| Liquidity sweep and reclaim analyst | 3 | 66.67 | 1 | 0 | n/a | 0 |
| M5 candle-quality analyst | 40 | 37.5 | 25 | 35 | 40 | 21 |
| Macro and news analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| Momentum analyst | 37 | 29.73 | 26 | 44 | 40.91 | 26 |
| Momentum exhaustion analyst | 11 | 36.36 | 7 | 16 | 37.5 | 10 |
| Quantitative agent 1 — weighted regression | 0 | n/a | 0 | 0 | n/a | 0 |
| Quantitative agent 2 — autoregression | 12 | 41.67 | 7 | 9 | 55.56 | 4 |
| Quantitative agent 3 — Kalman filter | 30 | 40 | 18 | 29 | 44.83 | 16 |
| Quantitative agent 4 — EWMA volatility | 33 | 45.45 | 18 | 32 | 46.88 | 17 |
| Quantitative agent 5 — cycle model | 7 | 42.86 | 4 | 16 | 56.25 | 7 |
| Quantitative agent 6 — analog search | 24 | 41.67 | 14 | 19 | 52.63 | 9 |
| SMC and liquidity analyst | 2 | 50 | 1 | 2 | 0 | 2 |
| Systematic breakout | 5 | 40 | 3 | 2 | 50 | 1 |
| Technical analyst | 13 | 30.77 | 9 | 22 | 40.91 | 13 |
| Trading-session breakout analyst | 6 | 33.33 | 4 | 3 | 33.33 | 2 |
| Volatility and regime analyst | 12 | 16.67 | 10 | 9 | 55.56 | 4 |
| Volume and auction analyst | 0 | n/a | 0 | 0 | n/a | 0 |
| hpFX multi-timeframe | 13 | 23.08 | 10 | 14 | 35.71 | 9 |

## Market regimes

- **ABNORMAL:** 44 resolved forecasts
- **BEAR_TREND:** 638 resolved forecasts
- **BULL_TREND:** 528 resolved forecasts
- **HIGH_VOLATILITY:** 88 resolved forecasts
- **RANGE:** 1012 resolved forecasts

## Execution evidence

- Quote observations: 108
- Valid quotes: 85
- Average quote age: 1754.5 ms
- Maximum quote age: 9391 ms
- Average observed spread: 0.2622 bps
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
