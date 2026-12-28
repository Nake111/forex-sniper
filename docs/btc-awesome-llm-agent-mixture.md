# BTC Awesome LLM Apps-inspired agent mixture

This integration adapts the upstream **Mixture of Agents** pattern from
[Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/starter_ai_agents/mixture_of_agents)
to the existing Forex Sniper BTCUSD research pipeline.

## What is integrated

- Three independent evidence families are compared: local deterministic specialists,
  the optional six-role Gemini panel, and external strategy-research agents.
- Each panel reports BUY/SELL/HOLD counts, sample size, its directional summary,
  and concise source evidence.
- The mixture reports cross-panel agreement, disagreement, missing panels, and
  the separate market-intelligence, BTC-quality, and Quant Desk checks.
- A timeout, missing model key, or unavailable panel is visible; it is never
  silently treated as agreement.

## Safety boundary

This is a research observer only. It has zero signal weight and cannot modify the
candidate, approve a paper trade, bypass BTC order-flow/quote/spread/calendar/
entry/OOS/risk checks, or place orders. The existing approval chain remains the
only authority. Panel agreement is not a probability, a backtest result, or a
claim of profitability.

No new paid model provider, SDK, API key, broker connection, or live-order
capability is introduced. Existing optional Gemini configuration remains
unchanged.
